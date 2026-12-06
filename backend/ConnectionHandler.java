
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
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
            System.out.println(firstLine);
        } catch (IOException e) {
        }
    }
}
