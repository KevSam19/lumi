package com.kevsam19.lumi;

import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.webkit.JavascriptInterface;
import android.widget.Toast;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/** Puente JS -> Android para guardar archivos exportados y compartir texto. */
public class NativeBridge {
    private final MainActivity activity;

    NativeBridge(MainActivity activity) {
        this.activity = activity;
    }

    @JavascriptInterface
    public String platform() {
        return "android";
    }

    @JavascriptInterface
    public String version() {
        return "1.0.0";
    }

    @JavascriptInterface
    public void saveText(final String filename, final String mime, final String content) {
        final MainActivity act = activity;
        act.runOnUiThread(() -> new Thread(() -> {
            String msg;
            try {
                String safe = (filename == null ? "lumi.txt" : filename).replaceAll("[^A-Za-z0-9._-]", "_");
                byte[] bytes = (content == null ? "" : content).getBytes(StandardCharsets.UTF_8);
                String type = (mime == null || mime.isEmpty()) ? "application/octet-stream" : mime;
                if (Build.VERSION.SDK_INT >= 29) {
                    ContentValues cv = new ContentValues();
                    cv.put(MediaStore.Downloads.DISPLAY_NAME, safe);
                    cv.put(MediaStore.Downloads.MIME_TYPE, type);
                    cv.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/LUMI");
                    cv.put(MediaStore.Downloads.IS_PENDING, 1);
                    Uri uri = act.getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                    if (uri == null) throw new Exception("sin URI");
                    try (OutputStream os = act.getContentResolver().openOutputStream(uri)) {
                        if (os == null) throw new Exception("sin salida");
                        os.write(bytes);
                    }
                    ContentValues done = new ContentValues();
                    done.put(MediaStore.Downloads.IS_PENDING, 0);
                    act.getContentResolver().update(uri, done, null, null);
                    msg = "Guardado en Descargas/LUMI/" + safe;
                } else {
                    File dir = new File(act.getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "LUMI");
                    if (!dir.exists() && !dir.mkdirs()) throw new Exception("sin carpeta");
                    File f = new File(dir, safe);
                    try (FileOutputStream fos = new FileOutputStream(f)) {
                        fos.write(bytes);
                    }
                    msg = "Guardado en " + f.getAbsolutePath();
                }
            } catch (Exception e) {
                msg = "No se pudo guardar el archivo";
            }
            final String out = msg;
            act.runOnUiThread(() -> Toast.makeText(act, out, Toast.LENGTH_LONG).show());
        }, "lumi-save").start());
    }

    @JavascriptInterface
    public void shareText(final String title, final String text) {
        final MainActivity act = activity;
        act.runOnUiThread(() -> {
            try {
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType("text/plain");
                i.putExtra(Intent.EXTRA_SUBJECT, title == null ? "LUMI" : title);
                i.putExtra(Intent.EXTRA_TEXT, text == null ? "" : text);
                act.startActivity(Intent.createChooser(i, "Compartir"));
            } catch (Exception ignored) {
            }
        });
    }
}
