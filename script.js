
// Dynamic copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mainNav.classList.remove('open'));
});

// Interactive Savings & Surplus Calculator
const amountInput = document.getElementById('monthlyAmount');
const monthsInput = document.getElementById('durationMonths');
const tierButtons = document.querySelectorAll('.tier-btn');
let selectedRate = 0.10;
let selectedMult = 1.5;
let selectedPlanName = 'Regular Thrift';

function formatNaira(num) {
  return '₦' + Math.round(num).toLocaleString('en-NG');
}

function updateCalculator() {
  const monthly = Number(amountInput.value);
  const months = Number(monthsInput.value);
  const principal = monthly * months;
  // Time-weighted illustrative annual surplus estimate
  const estSurplus = principal * selectedRate * (months / 12);
  const total = principal + estSurplus;
  const facility = principal * selectedMult;

  document.getElementById('amountDisplay').textContent = formatNaira(monthly);
  document.getElementById('monthsDisplay').textContent = months + (months === 1 ? ' Month' : ' Months');
  document.getElementById('principalOut').textContent = formatNaira(principal);
  document.getElementById('surplusOut').textContent = '+' + formatNaira(estSurplus);
  document.getElementById('totalProjected').textContent = formatNaira(total);
  document.getElementById('facilityOut').textContent = 'Up to ' + formatNaira(facility);

  const waText = `Hello Ease Wealth Cooperative, I used your website Savings Calculator:%0A` +
    `*Plan:* ${encodeURIComponent(selectedPlanName)}%0A` +
    `*Monthly Contribution:* ${encodeURIComponent(formatNaira(monthly))}%0A` +
    `*Duration:* ${months} Months%0A` +
    `*Projected Savings:* ${encodeURIComponent(formatNaira(total))}%0A` +
    `Please guide me on getting started.`;
  document.getElementById('sendPlanWa').href = `https://wa.me/2347040175176?text=${waText}`;
}

amountInput.addEventListener('input', updateCalculator);
monthsInput.addEventListener('input', updateCalculator);
tierButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tierButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedRate = Number(btn.dataset.rate);
    selectedMult = Number(btn.dataset.mult);
    selectedPlanName = btn.dataset.name;
    updateCalculator();
  });
});
updateCalculator();

// Flyer Gallery Lightbox
const lightbox = document.getElementById('flyerLightbox');
function openFlyer(title, desc, points) {
  document.getElementById('lbTitle').textContent = title;
  document.getElementById('lbDesc').textContent = desc;
  const list = document.getElementById('lbList');
  list.innerHTML = '';
  points.forEach(pt => {
    const li = document.createElement('li');
    li.textContent = pt;
    li.style.marginBottom = '6px';
    list.appendChild(li);
  });
  const msg = `Hello Ease Wealth Cooperative, I saw the flyer for *${encodeURIComponent(title)}* on your website and would like to register.`;
  document.getElementById('lbWaLink').href = `https://wa.me/2347040175176?text=${msg}`;
  lightbox.classList.add('open');
}
document.getElementById('closeLightbox').addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.remove('open');
});

// Form submission -> pre-filled WhatsApp message
document.getElementById('coopForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('fullName').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const interest = document.getElementById('interest').value;
  const location = document.getElementById('location').value.trim();
  const notes = document.getElementById('notes').value.trim();

  let message = `Hello Ease Wealth Multipurpose Cooperative Society Unlimited,%0A%0A` +
    `*New Website Registration*%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Phone:* ${encodeURIComponent(phone)}%0A` +
    `*Interest:* ${encodeURIComponent(interest)}%0A` +
    `*Location:* ${encodeURIComponent(location)}`;

  if (notes) {
    message += `%0A*Notes:* ${encodeURIComponent(notes)}`;
  }

  const whatsappUrl = `https://wa.me/2347040175176?text=${message}`;
  window.open(whatsappUrl, '_blank', 'noopener');
});

                                                 
