// Duration highlight toggle for treatments
const durTabs = document.querySelectorAll('#durTabs button');
const tiers = document.querySelectorAll('.svc-tier');

durTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    durTabs.forEach((b) => b.classList.remove('on'));
    btn.classList.add('on');
    const selected = btn.dataset.dur;
    tiers.forEach((tier) => {
      if (selected === 'all') {
        tier.classList.toggle('hi', tier.dataset.t === '90');
      } else {
        tier.classList.toggle('hi', tier.dataset.t === selected);
      }
    });
  });
});

// Coverage map zone highlight toggle
const zoneBtns = document.querySelectorAll('[data-zone-pick]');
const svgZ1 = document.getElementById('svgZ1');
const svgZ2 = document.getElementById('svgZ2');

zoneBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    zoneBtns.forEach((b) => b.classList.remove('on'));
    btn.classList.add('on');
    const zone = btn.dataset.zonePick;
    if (!svgZ1 || !svgZ2) return;
    if (zone === 'z1') {
      svgZ1.setAttribute('stroke-width', '2.5');
      svgZ1.setAttribute('opacity', '1');
      svgZ2.setAttribute('stroke-width', '1');
      svgZ2.setAttribute('opacity', '0.5');
    } else {
      svgZ1.setAttribute('stroke-width', '1.2');
      svgZ1.setAttribute('opacity', '0.55');
      svgZ2.setAttribute('stroke-width', '2.5');
      svgZ2.setAttribute('opacity', '1');
    }
  });
});
