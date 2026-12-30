//     [Library Management System (20 Marks)]

// var allBooks = ["English", "Math", "Urdu", "Computer", "Science", "History", "Geography", "Islamiyat"];

// var choice = prompt("Choose an option:\n1. Issue Book\n2. Return Book\n3. Search Book\n4. Show All Books");

// if (choice == "1") {
//     var bookName = prompt("Enter the book name you want to issue:");
//     var bookIndex = allBooks.indexOf(bookName);

//     if (bookIndex != -1) {
//         allBooks.splice(bookIndex, 1);
//         alert("Book Issued Successfully");
//     } else {
//         alert("Book Not Available");
//     }

// } else if (choice == "2") {
//     var bookName = prompt("Enter your return book name:");
//     allBooks.push(bookName);
//     alert("Book Returned Successfully");

// } else if (choice == "3") {
//     var bookName = prompt("Enter your search book name:");
//     var bookIndex = allBooks.indexOf(bookName);

//     if (bookIndex != -1) {
//         alert("Book Available");
//     } else {
//         alert("Book Not Available");
//     }

// } else if (choice == "4") {
//     for (var i = 0; i < allBooks.length; i++) {
//         document.write(allBooks[i] + "<br>");
//     }

// } else {
//     alert("Invalid Option");
// }


//       [Lucky Draw Game (20 Marks)]
// var randomNumber = 13;
// var attempts = 0;
// var won = false;

// for (var i = 1; i <= 5; i++) {

//     var guess = prompt("Guess the number between 1 and 20:");

//     attempts++;

//     if (guess == randomNumber) {
//         alert("Congratulations! You Won.");
//         won = true;
//         break;
//     }
// }

// if (won == false) {
//     alert("Better Luck Next Time.");
//     alert("Correct Number: " + randomNumber);
// }
// alert("Attempts Used: " + attempts);


//    [School Bus Management System (20 Marks)]

// School Bus Management System (20 Marks)
// var availableSeats = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

// var bookedSeats = [];

// var choice = prompt("Choose an option:\n1. Book Seat\n2. Cancel Booking\n3. Show Available Seats");

// if (choice == "1") {

// var seatNumber = Number(prompt("Enter the seat number you want to book:"));

// var seatIndex = availableSeats.indexOf(seatNumber);

// if (seatIndex != -1) {

// availableSeats.splice(seatIndex, 1);
// bookedSeats.push(seatNumber);

// alert("Seat Booked Successfully.");

// }else {

// alert("Seat Already Booked.");

// }

// }else if (choice == "2") {

// var seatNumber = Number(prompt("Enter the seat number you want to cancel:"));

// var seatIndex = bookedSeats.indexOf(seatNumber);

// if (seatIndex != -1) {

// bookedSeats.splice(seatIndex, 1);
// availableSeats.push(seatNumber);

// alert("Booking Cancelled Successfully.");

// }else {

// alert("Seat Not Booked.");

// }

// }else if (choice == "3") {

// alert("Showing Available Seats.");

// }else {

// alert("Invalid Option.");

// }

// Display Available Seats

// document.write("<h3>Available Seats:</h3>");

// for (var i = 0; i < availableSeats.length; i++) {

// document.write(availableSeats[i] + "<br>");

// }

// Display Booked Seats

// document.write("<h3>Booked Seats:</h3>");

// for (var i = 0; i < bookedSeats.length; i++) {

// document.write(bookedSeats[i] + "<br>");

// }
