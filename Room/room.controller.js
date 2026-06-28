/* ============================================================
   Room/room.controller.js
   Room filtering, search, availability logic
   ============================================================ */
const RoomController = (() => {

  /* ── Filter rooms by guests ── */
  function filterByGuests(rooms, adults, children) {
    if (!adults && !children) return rooms;
    return rooms.filter(r => r.adults >= (adults||1) && r.children >= (children||0));
  }

  /* ── Filter by style ── */
  function filterByStyle(rooms, style) {
    if (!style || style === 'all') return rooms;
    return rooms.filter(r => r.style === style);
  }

  /* ── Filter by price ── */
  function filterByPrice(rooms, maxUsd) {
    if (!maxUsd) return rooms;
    return rooms.filter(r => r.price_usd <= maxUsd);
  }

  /* ── Sort rooms ── */
  function sort(rooms, by) {
    const r = [...rooms];
    if (by === 'price-asc')  return r.sort((a,b) => a.price_usd - b.price_usd);
    if (by === 'price-desc') return r.sort((a,b) => b.price_usd - a.price_usd);
    if (by === 'size-desc')  return r.sort((a,b) => parseInt(b.size) - parseInt(a.size));
    return r; // default order
  }

  /* ── Get room by id / slug ── */
  function getById(id)     { return ROOMS_DATA.find(r => r.id === +id) || null; }
  function getBySlug(slug) { return ROOMS_DATA.find(r => r.slug === slug) || null; }

  /* ── Calculate total price ── */
  function calcTotal(room, nights) {
    const usd = room.price_usd * nights;
    const khr = usd * USD_TO_KHR;
    return { usd, khr };
  }

  return { filterByGuests, filterByStyle, filterByPrice, sort, getById, getBySlug, calcTotal };
})();
