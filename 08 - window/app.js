let buttons = document.querySelectorAll('.print');

function handleButtonClick(event) {
    // currentTarget refers to the element that the event listener is attached to
    // in this case, it is the button that was clicked
    //closest('.car') finds the closest ancestor element with the class 'car'
    // this is useful to get the specific car details that the button is associated with
    const individualCar = event.currentTarget.closest('.car');
    console.log(individualCar);

    if (individualCar) {
        // cloneNode(true) creates a deep copy of the element, including all its children
        // this is useful to get the full content of the car details for printing
        const carContent = individualCar.cloneNode(true);
        console.log(carContent);
        // window.open opens a new window or tab
        // '_blank' specifies that the new window should be opened in a new tab
        const printWindow = window.open('', '_blank');
        // write() writes the HTML content to the new window
        // this is where we define the structure of the printed page
        // using template literals allows us to easily include variables and HTML
        // carContent.innerHTML contains the HTML of the cloned car details
        printWindow.document.write(`
        <!DOCTYPE html>
        <html>
            <head>
            <title>Print Car Details</title>
            <style>
                body { font-family: Arial, sans-serif; }
                .car { margin: 20px; }
                @media print {
                button { display: none; }
            }
            </style>
            </head>
            <body>
            ${carContent.innerHTML}
            </body> 
        </html>
      `);

      // we close the document to finish writing to it
        // this is necessary to ensure that the content is fully loaded before printing
        printWindow.document.close();

        // onload event ensures that the print dialog is opened only after the new window is fully loaded
        // this prevents issues where the print dialog opens before the content is ready
        printWindow.onload = function () {

            // focus() brings the new window to the front
            // this is useful to ensure that the user sees the print dialog immediately
            printWindow.focus();
            // print() opens the print dialog for the user to print the content
            // this is the final step to allow the user to print the car details
            printWindow.print();
        };
    }
}

buttons.forEach(button => {
    button.addEventListener('click', handleButtonClick);
});
