package cl.pliegosric.app;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;

// Abre WhatsApp directamente con el PDF adjunto (y, si se conoce, en el chat del cliente)
@CapacitorPlugin(name = "WhatsApp")
public class WhatsAppPlugin extends Plugin {

    @PluginMethod
    public void sendPdf(PluginCall call) {
        String uri = call.getString("uri");
        String phone = call.getString("phone", "");
        if (uri == null || uri.isEmpty()) {
            call.reject("Falta el archivo PDF");
            return;
        }
        try {
            File file = new File(Uri.parse(uri).getPath());
            Uri content = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", file);
            String[] apps = {"com.whatsapp", "com.whatsapp.w4b"};
            for (String app : apps) {
                Intent intent = new Intent(Intent.ACTION_SEND);
                intent.setType("application/pdf");
                intent.putExtra(Intent.EXTRA_STREAM, content);
                intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                intent.setPackage(app);
                if (phone != null && phone.length() >= 10) {
                    intent.putExtra("jid", phone + "@s.whatsapp.net");
                }
                try {
                    getActivity().startActivity(intent);
                    JSObject ret = new JSObject();
                    ret.put("app", app);
                    call.resolve(ret);
                    return;
                } catch (ActivityNotFoundException e) {
                    // Probar con la siguiente versión de WhatsApp
                }
            }
            call.reject("WhatsApp no está instalado", "NO_WHATSAPP");
        } catch (Exception e) {
            call.reject("No se pudo abrir WhatsApp: " + e.getMessage());
        }
    }
}
