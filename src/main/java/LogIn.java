
import java.awt.*;
import java.awt.event.*;
import javax.swing.*;
import javax.swing.event.*;
import javax.swing.JTextField;
import javax.swing.JPasswordField;
import javax.swing.JButton;
import javax.swing.JLabel;
import javax.swing.JOptionPane;
import javax.swing.JPanel;
import javax.swing.JFrame;

public class LogIn extends JFrame{


    public static void main(String [] args){
        JFrame frame = new JFrame("LogIn Page");
        JLabel logInLabel = new  JLabel("Log In");
        JTextField username = new JTextField("Username");
        JPasswordField password = new JPasswordField("Password");
        JButton logInButton = new JButton("Log in");

        frame.setSize(1920,1080);

        frame.add(logInLabel);
        frame.add(username);
        frame.add(password);
        frame.add(logInButton);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        new LogIn().setVisible(true);

        //Setting locations for the buttons and text fields
        logInLabel.setAlignmentX(Component.CENTER_ALIGNMENT);
        username.setAlignmentX(Component.CENTER_ALIGNMENT);
        password.setAlignmentX(Component.CENTER_ALIGNMENT);
        logInButton.setAlignmentX(Component.CENTER_ALIGNMENT);
    }



}

