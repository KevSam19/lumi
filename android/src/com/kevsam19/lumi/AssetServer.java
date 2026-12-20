package com.kevsam19.lumi;

import android.content.res.AssetManager;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Servidor HTTP mínimo ligado solo a 127.0.0.1 que sirve los archivos de la app
 * desde los assets del APK. Necesario para que funcionen los módulos ES,
 * IndexedDB, Web Crypto y el service worker (contexto seguro).
 */
public class AssetServer {
    private final AssetManager assets;
    private final String root;
    private ServerSocket socket;
    private ExecutorService pool;
    private Thread thread;
    private int port;
    private final Map<String, String> mime = new HashMap<>();

    public AssetServer(AssetManager assets, String root) {
        this.assets = assets;
        this.root = root;
        mime.put("html", "text/html; charset=utf-8");
        mime.put("htm", "text/html; charset=utf-8");
        mime.put("css", "text/css; charset=utf-8");
        mime.put("js", "text/javascript; charset=utf-8");
        mime.put("mjs", "text/javascript; charset=utf-8");
        mime.put("json", "application/json; charset=utf-8");
        mime.put("webmanifest", "application/manifest+json; charset=utf-8");
        mime.put("svg", "image/svg+xml");
        mime.put("png", "image/png");
        mime.put("jpg", "image/jpeg");
        mime.put("jpeg", "image/jpeg");
        mime.put("webp", "image/webp");
        mime.put("ico", "image/x-icon");
        mime.put("woff2", "font/woff2");
        mime.put("woff", "font/woff");
        mime.put("txt", "text/plain; charset=utf-8");
    }

    public void start() throws IOException {
        socket = new ServerSocket(0, 50, InetAddress.getByName("127.0.0.1"));
        port = socket.getLocalPort();
        pool = Executors.newFixedThreadPool(4);
        thread = new Thread(() -> {
            while (!socket.isClosed()) {
                try {
                    final Socket client = socket.accept();
                    pool.execute(() -> handle(client));
                } catch (IOException e) {
                    if (socket.isClosed()) break;
                }
            }
        }, "lumi-http");
        thread.setDaemon(true);
        thread.start();
    }

    public int getPort() {
        return port;
    }

    public String baseUrl() {
        return "http://127.0.0.1:" + port;
    }

    public void stop() {
        try {
            if (socket != null) socket.close();
        } catch (IOException ignored) {
        }
        if (pool != null) pool.shutdownNow();
    }

    private void handle(Socket client) {
        try (Socket s = client) {
            s.setSoTimeout(15000);
            InputStream rawIn = s.getInputStream();
            ByteArrayOutputStream headBuf = new ByteArrayOutputStream();
            int cur;
            StringBuilder tail = new StringBuilder();
            while ((cur = rawIn.read()) != -1) {
                headBuf.write(cur);
                if (headBuf.size() > 32768) return;
                tail.append((char) cur);
                if (tail.length() > 4) tail.delete(0, tail.length() - 4);
                String t = tail.toString();
                if (t.endsWith("\r\n\r\n") || t.endsWith("\n\n")) break;
            }
            String head = new String(headBuf.toByteArray(), StandardCharsets.UTF_8);
            String firstLine = head.split("\r?\n", 2)[0];
            String[] parts = firstLine.split(" ");
            if (parts.length < 2) return;
            String method = parts[0];
            String target = parts[1];
            OutputStream out = s.getOutputStream();
            if (!"GET".equals(method) && !"HEAD".equals(method)) {
                respond(out, 405, "text/plain; charset=utf-8", "Method Not Allowed".getBytes(StandardCharsets.UTF_8), false);
                return;
            }
            int cut = target.indexOf('?');
            if (cut >= 0) target = target.substring(0, cut);
            cut = target.indexOf('#');
            if (cut >= 0) target = target.substring(0, cut);
            String path = URLDecoder.decode(target, "UTF-8");
            if (path.equals("/") || path.isEmpty()) path = "/index.html";
            if (path.contains("..") || path.contains("\\") || path.contains("\0")) {
                respond(out, 403, "text/plain; charset=utf-8", "Forbidden".getBytes(StandardCharsets.UTF_8), false);
                return;
            }
            byte[] data = null;
            boolean isHtmlFallback = false;
            try {
                data = readAsset(root + path);
            } catch (IOException e) {
                if (!path.substring(path.lastIndexOf('/') + 1).contains(".")) {
                    try {
                        data = readAsset(root + "/index.html");
                        isHtmlFallback = true;
                    } catch (IOException ignored) {
                    }
                }
            }
            if (data == null) {
                respond(out, 404, "text/plain; charset=utf-8", "Not Found".getBytes(StandardCharsets.UTF_8), "HEAD".equals(method));
                return;
            }
            String type = isHtmlFallback ? mime.get("html") : mime.getOrDefault(extension(path), "application/octet-stream");
            respond(out, 200, type, data, "HEAD".equals(method));
        } catch (Exception ignored) {
        }
    }

    private byte[] readAsset(String name) throws IOException {
        try (InputStream is = assets.open(name, AssetManager.ACCESS_STREAMING)) {
            ByteArrayOutputStream bos = new ByteArrayOutputStream(Math.max(1024, is.available()));
            byte[] buf = new byte[16384];
            int n;
            while ((n = is.read(buf)) != -1) bos.write(buf, 0, n);
            return bos.toByteArray();
        }
    }

    private static String extension(String path) {
        int i = path.lastIndexOf('.');
        if (i < 0) return "";
        return path.substring(i + 1).toLowerCase(Locale.ROOT);
    }

    private static void respond(OutputStream out, int code, String type, byte[] body, boolean headOnly) throws IOException {
        String reason = code == 200 ? "OK" : code == 404 ? "Not Found" : code == 403 ? "Forbidden" : "Error";
        String headers = "HTTP/1.1 " + code + " " + reason + "\r\n"
                + "Content-Type: " + type + "\r\n"
                + "Content-Length: " + body.length + "\r\n"
                + "Cache-Control: no-cache\r\n"
                + "X-Content-Type-Options: nosniff\r\n"
                + "Connection: close\r\n\r\n";
        out.write(headers.getBytes(StandardCharsets.UTF_8));
        if (!headOnly) out.write(body);
        out.flush();
    }
}
