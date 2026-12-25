function calculatePrice(qty, pricePerTicket) {
    return qty * pricePerTicket;
  }
  
  const visitorAgeInput = document.getElementById("visitorAge");
  const ticketQtyInput = document.getElementById("ticketQty");
  const btnCalculate = document.getElementById("btnCalculate");
  const summaryResult = document.getElementById("summaryResult");
  const alertMessage = document.getElementById("alertMessage");
  
  btnCalculate.addEventListener("click", function() {
    const age = Number(visitorAgeInput.value);
    const qty = Number(ticketQtyInput.value);
  
    alertMessage.innerText = "";
  
    if (qty <= 0 || Number.isNaN(qty)) {
      alert("กรุณาระบุจำนวนบัตรอย่างน้อย 1 ใบ");
      alertMessage.innerText = "กรุณาระบุจำนวนบัตรอย่างน้อย 1 ใบ";
      summaryResult.innerText = "";
      return;
    }
  
    let pricePerTicket;
    let typeLabel;
  
    if (age < 18) {
      pricePerTicket = 50;
      typeLabel = "เด็ก/นักเรียน (50 บาท/ใบ)";
    } else {
      pricePerTicket = 100;
      typeLabel = "ผู้ใหญ่ (100 บาท/ใบ)";
    }
  
    const total = calculatePrice(qty, pricePerTicket);
    summaryResult.innerText = "ยอดชำระทั้งหมด: " + total + " บาท (" + typeLabel + ")";
  });