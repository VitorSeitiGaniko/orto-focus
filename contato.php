<?php

if(isset($_POST['email']) && !empty($_POST['email'])){
$name = addslashes($_POST['name']);
$email = addslashes($_POST['email']);
$cellphone = addslashes($_POST['cellphone']);
$message = addslashes($_POST['message']);

$to = "contato@ortofocus.com.br";
$subject = "Contato - Orto Focus";
$body = "Nome: ".$name. "\r\n".
        "Email: ".$email. "\r\n".
        "Celular: ".$cellphone. "\r\n".
        "Mensagem: ".$message;

$header = "From:cliente@ortofocus.com.br"."\r\n".    
            "Reply-To:".$email."\e\n".
            "X=Mailer:PHP/".phpversion();

if(mail($to,$subject,$body,$header)){

    echo "<a href='/'><img src='./img/sucesso_email_enviado.jpg' style = 'width: 30%; display: block; margin: auto; margin-top: 17%;'></a>";

}else{

    echo("O email não pode ser enviado");

}

}




?>