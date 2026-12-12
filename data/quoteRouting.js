// "Get a Quick Quote" — what a visitor can ask for, and which team it is for.
// All enquiries are emailed to sales@essarsons.in (see SALES_EMAIL in server.js);
// the team name goes in the subject line. Each option points at a unit in
// contactUnits.js, whose phone number is used for the WhatsApp button shown
// after the form is sent.
const contactUnits = require('./contactUnits');

const unitByDivision = Object.fromEntries(contactUnits.map((u) => [u.division, u]));

const options = [
  {
    key: 'architectural-glass',
    label: 'Architectural glass',
    hint: 'Facades, railings, partitions, skylights',
    unit: 'Head Office',
    team: 'Architectural Glass',
    paths: ['/business/architectural-glass'],
  },
  {
    key: 'bulk-glass',
    label: 'Glass in bulk',
    hint: 'Float, toughened, laminated sheets',
    unit: 'Glass Imports and Trading',
    team: 'Glass Imports and Trading',
    paths: ['/business/glass-wholesale'],
  },
  {
    key: 'windows-doors',
    label: 'Windows & doors',
    hint: 'Aluminium and uPVC, glass partitions',
    unit: 'Facade and Fenestration',
    team: 'Facade and Fenestration',
    paths: ['/business/windoors'],
  },
  {
    key: 'lifting',
    label: 'Hoists & lifting',
    hint: 'Chain and wire rope hoists, winches, slings',
    unit: 'Industrial Lifting, Material Handling and Rigging Solutions',
    team: 'Industrial Lifting',
    paths: ['/business/lifters'],
  },
  {
    key: 'construction',
    label: 'Construction',
    hint: 'Turnkey builds, commercial projects',
    unit: 'Construction',
    team: 'Construction',
    paths: ['/business/constructions'],
  },
  {
    key: 'other',
    label: 'Something else',
    hint: 'Not sure — we’ll route it for you',
    unit: 'Head Office',
    team: 'Essar Sons',
    paths: [],
  },
];

const industries = [
  'Homeowner / Residential',
  'Builder / Developer',
  'Contractor / Fabricator',
  'Architect / Interior Designer',
  'Factory / Industrial',
  'Commercial / Office / Retail',
  'Warehouse / Logistics',
  'Government / Infrastructure',
  'Dealer / Trader',
  'Other',
];

function routeFor(key) {
  const opt = options.find((o) => o.key === key);
  if (!opt) return null;
  const unit = unitByDivision[opt.unit] || unitByDivision['Head Office'];
  const phone = unit.contacts && unit.contacts[0] ? unit.contacts[0].phone : '';
  return { ...opt, email: opt.email || unit.email, phone };
}

// Pre-select a category from the page the visitor is on.
function defaultFor(path) {
  if (!path) return '';
  const hit = options.find((o) => o.paths.some((p) => path === p || path.startsWith(p + '/')));
  return hit ? hit.key : '';
}

module.exports = { options, industries, routeFor, defaultFor };
