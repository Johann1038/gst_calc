$(document).ready(function () {
  // Function to calculate GST and display values
  function calculateGST() {
    const amount = parseFloat($('#amount').val());
    const gstRate = parseFloat($('#gst').val());

    // Check for valid input
    if (!isNaN(amount) && !isNaN(gstRate)) {
      const gstAmount = (gstRate / 100) * amount;
      const totalAmount = amount + gstAmount;

      // Display results
      $('#actualAmount').text(amount.toFixed(2));
      $('#gstAmount').text(gstAmount.toFixed(2));
      $('#totalAmount').text(totalAmount.toFixed(2));
    } else {
      // Clear results if input is invalid
      $('#actualAmount').text('--');
      $('#gstAmount').text('--');
      $('#totalAmount').text('--');
    }
  }

  // Event: keyup in amount input
  $('#amount').keyup(function () {
    calculateGST();
  });

  // Event: change in GST dropdown
  $('#gst').change(function () {
    calculateGST();
  });

  // Event: click on Reset button
  $('#resetBtn').click(function () {
    $('#amount').val('');
    $('#gst').val('');
    $('#actualAmount').text('--');
    $('#gstAmount').text('--');
    $('#totalAmount').text('--');
  });
});
