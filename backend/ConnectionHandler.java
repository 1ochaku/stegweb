
import java.io.*;
import java.net.Socket;

public class ConnectionHandler implements Runnable {
    Socket socket;

    ConnectionHandler(Socket socket) {
        this.socket = socket;
    }
    
    @Override 
    public void run() {
        try {
            InputStream input = socket.getInputStream();
            BufferedReader reader = new BufferedReader(new InputStreamReader(input));
            
            String firstLine = reader.readLine();
            String[] parts = firstLine.split(" ");

            String method = parts[0];
            String path = parts[1];

            if (method.equals("GET") && path.equals("/")) {
                OutputStream output = socket.getOutputStream();
                String html = "<html><body><h1>StegWeb</h1></body></html>";
                String response = "HTTP/1.1 200 OK\r\n" +
                                  "Content-Type: text/html\r\n" +
                                  "Content-Length: " + html.length() + "\r\n" +
                        "\r\n" + html;
                output.write(response.getBytes());
            } else {
                // String inputs = reader.readLine();
                // while (!inputs.isEmpty()) {
                //     System.out.println(inputs);
                //     inputs = reader.readLine();
                // }
            }

            socket.close();
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}
