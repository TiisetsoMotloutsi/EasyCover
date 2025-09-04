package Server;

import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.Headers;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URI;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.Map;

public class FuneServer {
    // File map
    private static final Map<String, String> quotes = new HashMap<>();

    public static void main(String[] args) {
        try {
            // Set server
            HttpServer server = HttpServer.create(new InetSocketAddress(8000), 0);
            server.createContext("/pdf", new DownloadHandler());
            server.setExecutor(null); // creates a default executor
            System.out.println("Server started at http://localhost:8000");
            server.start();

        } catch (IOException ioe) {
            ioe.printStackTrace();
            System.err.println("Inet...  Error, FuneMain");
        } catch (Exception e) {
            e.printStackTrace();
            System.err.println("Error, FuneMain");
        }
    }

    static class DownloadHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if (!exchange.getRequestMethod().equalsIgnoreCase("GET")) {
                exchange.sendResponseHeaders(405, -1); // Method Not Allowed
                return;
            }

            URI requestURI = exchange.getRequestURI();
            String query = requestURI.getQuery();
            String key = null;

            // Parse query string, e.g. file=example.pdf
            if (query != null) {
                for (String param : query.split("&")) {
                    String[] pair = param.split("=");
                    if (pair.length == 2 && pair[0].equals("file")) {
                        key = pair[1];
                        break;
                    }
                }
            }

            if (key == null || !quotes.containsKey(key)) {
                // Basic check to prevent directory traversal
                exchange.sendResponseHeaders(400, -1); // Bad Request
                return;
            }

            // Get file path
            String filePath = quotes.get(key);
            Path pdfPath = Path.of(filePath);

            if (!Files.exists(pdfPath)) {
                exchange.sendResponseHeaders(404, -1); // Not Found
                return;
            }

            byte[] pdfBytes = Files.readAllBytes(pdfPath);

            Headers headers = exchange.getResponseHeaders();
            headers.set("Content-Type", "application/pdf");
            headers.set("Content-Disposition", "inline; filename=\"" + pdfPath.getFileName() + "\"");

            exchange.sendResponseHeaders(200, pdfBytes.length);

            try (OutputStream os = exchange.getResponseBody()) {
                os.write(pdfBytes);
            }

        }
    }
}
