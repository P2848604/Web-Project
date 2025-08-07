<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "course_hub";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$name = $_POST['name'];
$email = $_POST['email'];
$program = $_POST['program'];

$sql = "INSERT INTO interested_students (name, email, program) VALUES ('$name', '$email', '$program')";

if ($conn->query($sql) === TRUE) {
    echo "New record created successfully";
} else {
    echo "Error: " . $sql . "<br>" . $conn->error;
}

$conn->close();
?>
