package com.onezero.alongjourney;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Locale;

/** Abre el juego, que viaja completo dentro de la app. No hay permiso de internet. */
public class Viaje extends Activity {
    private static final String CASA = "https://alongjourney.invalid/";
    private static final int ELEGIR = 1, GUARDAR = 2;
    private WebView v;
    private AudioManager audio;
    private ValueCallback<Uri[]> espera;
    private byte[] porGuardar;
    private TextToSpeech voz;
    private volatile boolean vozLista;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        audio = (AudioManager) getSystemService(AUDIO_SERVICE);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) getWindow().getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        v = new WebView(this);
        v.setBackgroundColor(Color.rgb(34, 48, 58));
        v.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = v.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true); // para leer las canciones que la persona escoge
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100); // el tamaño del texto se ajusta dentro del juego
        v.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest r) {
                String u = r.getUrl().toString();
                if (!u.startsWith("http")) return null; // blob: y data: son del propio juego
                if (u.equals(CASA)) try { return new WebResourceResponse("text/html", "utf-8", getAssets().open("index.html")); } catch (IOException e) { /* no puede faltar: va en el paquete */ }
                return new WebResourceResponse("text/plain", "utf-8", 404, "No", null, new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) { afuera(r.getUrl()); return true; }
        });
        v.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (espera != null) espera.onReceiveValue(null);
                espera = cb;
                boolean musica = p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE;
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(musica ? "audio/*" : "*/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE, musica);
                try { startActivityForResult(i, ELEGIR); } catch (ActivityNotFoundException e) { espera = null; cb.onReceiveValue(null); }
                return true;
            }
        });
        v.addJavascriptInterface(new Puente(), "ALJ");
        setContentView(v);
        if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::atras);
        v.loadUrl(CASA);
    }

    private void afuera(Uri u) {
        if (!"https".equals(u.getScheme())) return;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { /* sin navegador no hay a dónde ir */ }
    }
    private void atras() { v.evaluateJavascript("window.atrasAndroid&&atrasAndroid()", r -> { if (!"true".equals(r)) moveTaskToBack(true); }); }
    @SuppressWarnings("deprecation") @Override public void onBackPressed() { atras(); }

    @SuppressWarnings("deprecation") @Override public void onWindowFocusChanged(boolean si) {
        super.onWindowFocusChanged(si);
        if (!si) return;
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) { c.hide(WindowInsets.Type.systemBars()); c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); }
        } else v.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }
    @Override protected void onPause() { v.onPause(); if (voz != null) voz.stop(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); v.onResume(); }
    @Override protected void onDestroy() { if (voz != null) voz.shutdown(); v.destroy(); super.onDestroy(); }

    @Override protected void onActivityResult(int que, int r, Intent d) {
        super.onActivityResult(que, r, d);
        if (que == ELEGIR && espera != null) {
            Uri[] l = null;
            if (r == RESULT_OK && d != null) {
                if (d.getClipData() != null) { l = new Uri[d.getClipData().getItemCount()]; for (int i = 0; i < l.length; i++) l[i] = d.getClipData().getItemAt(i).getUri(); }
                else if (d.getData() != null) l = new Uri[] { d.getData() };
            }
            espera.onReceiveValue(l); espera = null;
        } else if (que == GUARDAR) {
            byte[] b = porGuardar; porGuardar = null;
            if (r == RESULT_OK && d != null && d.getData() != null && b != null) try (OutputStream o = getContentResolver().openOutputStream(d.getData())) { if (o != null) o.write(b); } catch (IOException e) { android.widget.Toast.makeText(this, R.string.no_guardo, android.widget.Toast.LENGTH_LONG).show(); }
        }
    }

    private final class Puente {
        /** Los botones de música del celular: mandan sobre lo que esté sonando, sea la app que sea. */
        @JavascriptInterface public void musica(String que) {
            int k = "sig".equals(que) ? KeyEvent.KEYCODE_MEDIA_NEXT : "ant".equals(que) ? KeyEvent.KEYCODE_MEDIA_PREVIOUS : KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE;
            long t = SystemClock.uptimeMillis();
            audio.dispatchMediaKeyEvent(new KeyEvent(t, t, KeyEvent.ACTION_DOWN, k, 0));
            audio.dispatchMediaKeyEvent(new KeyEvent(t, t, KeyEvent.ACTION_UP, k, 0));
        }
        @JavascriptInterface public boolean suena() { return audio.isMusicActive(); }
        @JavascriptInterface public void likeMusic() {
            runOnUiThread(() -> { Intent i = getPackageManager().getLaunchIntentForPackage("com.likemusic.app"); if (i != null) startActivity(i); else afuera(Uri.parse("https://juanfeliperico369-stack.github.io/Like-Music/")); });
        }
        @JavascriptInterface public void abrir(String u) { runOnUiThread(() -> afuera(Uri.parse(u))); }
        /** Texto, o una imagen como data:…;base64. La persona escoge dónde queda. */
        @JavascriptInterface public void guardar(String nombre, String datos) {
            int c = datos.startsWith("data:") ? datos.indexOf(',') : -1;
            byte[] b = c > 0 ? Base64.decode(datos.substring(c + 1), Base64.DEFAULT) : datos.getBytes(StandardCharsets.UTF_8);
            runOnUiThread(() -> {
                porGuardar = b;
                try { startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(c > 0 ? "image/jpeg" : "application/json").putExtra(Intent.EXTRA_TITLE, nombre), GUARDAR); } catch (ActivityNotFoundException e) { porGuardar = null; }
            });
        }
        @JavascriptInterface public void decir(String t, String idioma) {
            runOnUiThread(() -> {
                if (t.isEmpty()) { if (voz != null) voz.stop(); return; }
                if (voz == null) voz = new TextToSpeech(Viaje.this, r -> { vozLista = r == TextToSpeech.SUCCESS; if (vozLista) leer(t, idioma); });
                else if (vozLista) leer(t, idioma);
            });
        }
        private void leer(String t, String idioma) { voz.setLanguage(Locale.forLanguageTag(idioma)); voz.speak(t, TextToSpeech.QUEUE_FLUSH, null, "alj"); }
    }
}
