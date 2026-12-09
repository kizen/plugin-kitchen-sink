// Kitchen Sink App · Block · Record Block
//
// `types: ["records"]` targets the record-detail block surface, one of the four declared block
// types (homepages · dashboards · charts · records). It packages like any other block. Its buttons
// open Kizen's own Log Activity and Schedule Activity modals for the record on screen
// (eventScripts/logActivity.js and scheduleActivity.js).

this.outputUI(`
  <div class="ks-block">
    <div class="ks-block__header">
      <span class="ks-block__badge">RECORD</span>
      <span class="ks-block__title">Record Block</span>
    </div>
    <p class="ks-block__desc">
      Minimal config: sizing and <code>when</code> omitted, so the packager applies default grid
      bounds (1–12) and the block is always offered.
    </p>
    <div class="ks-block__actions">
      <button class="ks-block__btn" data-script="logActivity">Log an activity</button>
      <button class="ks-block__btn" data-script="scheduleActivity">Schedule an activity</button>
    </div>
  </div>
`);
