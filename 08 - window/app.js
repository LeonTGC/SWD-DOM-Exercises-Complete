let buttons = document.querySelectorAll('.print');

function handleButtonClick(event) {
    const individualCar = event.currentTarget.closest('.car');
    console.log(individualCar);

    if (individualCar) {
        const carContent = individualCar.cloneNode(true);
        console.log(carContent);
        const printWindow = window.open('', '_blank');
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
        printWindow.document.close();

        printWindow.onload = function () {
            printWindow.focus();
            printWindow.print();
        };
    }
}

buttons.forEach(button => {
    button.addEventListener('click', handleButtonClick);
});
