/* ============================================================
   Controller/booking.controller.js
   Handles booking logic, validation, payment flow
   ============================================================ */
const BookingController = (() => {

  /* ── Step management ── */
  let currentStep = 1;
  const TOTAL_STEPS = 3;

  function goStep(n) {
    currentStep = n;
    document.querySelectorAll('.step-panel').forEach((p,i) => {
      p.classList.toggle('active', i+1 === n);
    });
    document.querySelectorAll('.step-dot').forEach((d,i) => {
      d.classList.toggle('done',    i+1 < n);
      d.classList.toggle('active',  i+1 === n);
    });
    document.querySelectorAll('.step-label').forEach((l,i) => {
      l.classList.toggle('active', i+1 === n);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ── Validate Step 1 (guest info) ── */
  function validateStep1() {
    const fields = ['g-first','g-last','g-email','g-phone','g-country'];
    let ok = true;
    fields.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const empty = !el.value.trim();
      el.classList.toggle('invalid', empty);
      if (empty) ok = false;
    });
    const email = document.getElementById('g-email')?.value;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById('g-email').classList.add('invalid');
      ok = false;
    }
    return ok;
  }

  /* ── Validate Step 2 (payment) ── */
  function validateStep2() {
    const method = document.querySelector('input[name="pay-method"]:checked')?.value;
    if (!method) { alert('Please select a payment method.'); return false; }
    if (method === 'card') {
      const fields = ['card-number','card-name','card-expiry','card-cvv'];
      let ok = true;
      fields.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        const empty = !el.value.trim();
        el.classList.toggle('invalid', empty);
        if (empty) ok = false;
      });
      const num = document.getElementById('card-number')?.value.replace(/\s/g,'');
      if (num && (num.length < 13 || num.length > 19 || isNaN(num))) {
        document.getElementById('card-number').classList.add('invalid');
        ok = false;
      }
      return ok;
    }
    return true; // ABA QR — just show QR
  }

  /* ── Save guest info from form ── */
  function collectGuestInfo() {
    const b = BookingModel.load();
    b.guest.first   = document.getElementById('g-first')?.value.trim() || '';
    b.guest.last    = document.getElementById('g-last')?.value.trim()  || '';
    b.guest.email   = document.getElementById('g-email')?.value.trim() || '';
    b.guest.phone   = document.getElementById('g-phone')?.value.trim() || '';
    b.guest.country = document.getElementById('g-country')?.value      || '';
    b.guest.notes   = document.getElementById('g-notes')?.value.trim() || '';
    BookingModel.save(b);
  }

  /* ── Save payment info ── */
  function collectPaymentInfo() {
    const b = BookingModel.load();
    b.payment = document.querySelector('input[name="pay-method"]:checked')?.value || 'card';
    if (b.payment === 'card') {
      b.card.number = document.getElementById('card-number')?.value.trim() || '';
      b.card.name   = document.getElementById('card-name')?.value.trim()   || '';
      b.card.expiry = document.getElementById('card-expiry')?.value.trim() || '';
      b.card.cvv    = document.getElementById('card-cvv')?.value.trim()    || '';
    }
    BookingModel.save(b);
  }

  /* ── Confirm booking ── */
  function confirmBooking() {
    const b = BookingModel.load();
    b.id      = BookingModel.generate_id();
    b.status  = 'confirmed';
    b.created = new Date().toISOString();
    BookingModel.save(b);
    BookingModel.saveConfirm(b);
    return b;
  }

  return { goStep, validateStep1, validateStep2, collectGuestInfo, collectPaymentInfo, confirmBooking, get currentStep() { return currentStep; } };
})();
