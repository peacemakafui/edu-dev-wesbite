<?php 
    $to = "makafuiatimpo@gmail.com"; // this is your Email address
    $from = $_POST['email']; // this is the sender's Email address
    $name = $_POST['name'];
    $phone = $_POST['phone'];
    $service = $_POST['service'];
    $subject_form = $_POST['subject'];
    $subject = "Contact Request - EduDev Centre Ghana - " . $subject_form;
    $message = "New Contact Request from EduDev Website\n\n" . 
               "Name: " . $name . "\n" .
               "Email: " . $from . "\n" .
               "Phone: " . $phone . "\n" .
               "Service Interest: " . $service . "\n" .
               "Subject: " . $subject_form . "\n\n" .
               "Message:\n" . $_POST['message'];

    $headers = "From: " . $from . "\r\n";
    $headers .= "Reply-To: " . $from . "\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

    if (mail($to, $subject, $message, $headers)) {
        echo("<script>console.log('Mail successfully sent')</script>");
        header('Location: thanks.html');
    } else {
        echo("<script>console.log('Oops, something went wrong. Please try again later');</script>");
    }
?>