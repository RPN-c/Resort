/* ============================================================
   Model/booking.model.js
   Booking data structure & localStorage persistence
   ============================================================ */
const BookingModel = (() => {
  const KEY = 'khr_booking';
  const KEY_CONFIRM = 'khr_confirm';

  function empty() {
    return {
      id:          null,
      room_id:     null,
      room_name:   '',
      checkin:     '',
      checkout:    '',
      nights:      1,
      adults:      1,
      children:    0,
      price_usd:   0,
      total_usd:   0,
      total_khr:   0,
      payment:     '', // 'card' | 'aba'
      guest: {
        first:   '',
        last:    '',
        email:   '',
        phone:   '',
        country: '',
        notes:   '',
      },
      card: {
        number:  '',
        name:    '',
        expiry:  '',
        cvv:     '',
      },
      status:    'pending', // pending | confirmed
      created:   null,
    };
  }

  function save(data)    { localStorage.setItem(KEY, JSON.stringify(data)); }
  function load()        { try { return JSON.parse(localStorage.getItem(KEY)) || empty(); } catch { return empty(); } }
  function saveConfirm(d){ localStorage.setItem(KEY_CONFIRM, JSON.stringify(d)); }
  function loadConfirm() { try { return JSON.parse(localStorage.getItem(KEY_CONFIRM)); } catch { return null; } }
  function clear()       { localStorage.removeItem(KEY); }

  function generate_id() {
    return 'KHR-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substr(2,4).toUpperCase();
  }

  return { empty, save, load, saveConfirm, loadConfirm, clear, generate_id };
})();
