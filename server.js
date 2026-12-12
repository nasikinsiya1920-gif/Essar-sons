require('dotenv').config();

const express = require('express');
const path = require('path');
const { Resend } = require('resend');

const company = require('./data/company');
const divisions = require('./data/divisions');
const { PROJECTS, projectsFor, projectBySlug } = require('./data/projects');
const firms = require('./data/firms');
const flagshipFirms = require('./data/flagshipFirms');
const contactUnits = require('./data/contactUnits');
const quoteRouting = require('./data/quoteRouting');
const team = require('./data/team');
const clients = require('./data/clients');
const blogPosts = require('./data/blog');

const app = express();
const PORT = process.env.PORT || 3000;
const resend = new Resend(process.env.RESEND_API_KEY);
const ENQUIRY_FROM_EMAIL = 'noreply@essarsons.com';

app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'views'));

// The quick-quote form can carry a small photo, so it gets a bigger JSON limit;
// every other route keeps the default.
const defaultJson = express.json();
app.use((req, res, next) => (req.path === '/api/quick-quote' ? next() : defaultJson(req, res, next)));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(process.cwd(), 'public')));

// Data available to every view.
app.use((req, res, next) => {
  res.locals.company = company;
  res.locals.divisions = divisions;
  res.locals.currentPath = req.path;
  res.locals.quoteRouting = quoteRouting;
  next();
});

app.get('/', (req, res) => {
  const splitAt = Math.ceil(clients.length / 2);
  res.render('home', {
    title: 'Glass, Aluminium & Construction Solutions',
    description: 'Glass, aluminium and structural solutions that people can build their lives and businesses around — engineered with precision, delivered with care.',
    clientsRowA: clients.slice(0, splitAt),
    clientsRowB: clients.slice(splitAt),
    projects: projectsFor('all').slice(0, 6),
    homeUnits: contactUnits.filter((u) => u.showOnHome),
  });
});

app.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Us',
    description: 'For more than 40 years, Essar has been a leader in the glass industry, manufacturing both structural and decorative glass.',
    team,
  });
});

app.get('/businesses', (req, res) => {
  res.render('businesses', {
    title: 'Our Businesses',
    description: 'Essar Sons Group operates across architectural glass and glass trading (Essar Glass), facade and fenestration (Essar Windoors), industrial lifting and material handling, and construction (ACPL) — five divisions, one standard.',
  });
});

app.get('/projects', (req, res) => {
  res.render('projects', {
    title: 'Projects',
    description: 'Every project the group has delivered, across architectural glass, wholesale supply, fabrication and construction. Filter by division.',
    projects: PROJECTS,
  });
});

app.get('/projects/:slug', (req, res, next) => {
  const project = projectBySlug(req.params.slug);
  if (!project) return next();
  res.render('project-detail', {
    title: project.metaTitle || project.title,
    description: project.metaDescription || project.desc,
    project,
  });
});

app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact Us',
    description: 'Every unit of the group keeps its own desk. Find contact details and addresses for our head office and all five business divisions.',
    contactUnits,
  });
});

app.get('/enquiry-received', (req, res) => {
  res.render('enquiry-received', {
    title: 'Enquiry Received',
    description: 'Thank you for reaching out to Essar Sons Group. Our team will review your enquiry and get back to you shortly.',
  });
});

app.get('/blog', (req, res) => {
  res.render('blog', {
    title: 'Blog',
    description: 'Practical, accurate guides on glass, facades and lifting equipment from Essar Sons Group — toughened vs laminated glass, aluminium vs UPVC windows, and how to choose lifting belts.',
    posts: blogPosts,
  });
});

app.get('/blog/:slug', (req, res, next) => {
  const post = blogPosts.find((p) => p.slug === req.params.slug);
  if (!post) return next();
  res.render('blog-post', {
    title: post.metaTitle ? post.metaTitle.replace(/\s*\|\s*Essar Sons Group$/, '') : post.title,
    description: post.description,
    post,
  });
});

app.get('/business/architectural-glass', (req, res) => {
  const firm = flagshipFirms.architectural;
  res.render('flagship', {
    title: firm.name,
    description: firm.tagline,
    firm,
    projects: projectsFor('architectural').slice(0, 6),
  });
});

app.get('/business/glass-wholesale', (req, res) => {
  const firm = flagshipFirms.wholesale;
  res.render('flagship', {
    title: 'Laminated Glass Supplier in Maharashtra',
    description: 'Essar Sons Group is a laminated glass supplier in Maharashtra, wholesaling float, laminated and processed glass to retailers and fabricators across Mumbai, Pune, Surat and Nashik.',
    h1: "Glass Imports and Trading, Maharashtra's Laminated Glass Supplier.",
    firm,
    projects: projectsFor('wholesale').slice(0, 6),
  });
});

const firmSeoOverrides = {
  windoors: {
    title: 'Facade Contractor in Mumbai',
    description: 'Essar Windoors is a facade contractor in Mumbai, delivering aluminium fabrication and glass façade solutions — windows, doors, partitions and cubicles.',
    h1: "Facade and Fenestration, Mumbai's Facade Contractor for Aluminium and Glass.",
  },
  lifters: {
    title: 'Industrial Lifting Equipment Supplier in Mumbai',
    description: 'Excel Traders and Muzaf Enterprise are an industrial lifting equipment supplier in Mumbai, supplying hoists, winches, slings and material handling equipment nationwide.',
    h1: "Lifting Tackles and Material Handling — Mumbai's Industrial Lifting Equipment Supplier.",
    offeringsHeading: 'Our Product Range.',
  },
  constructions: {
    title: 'Commercial Construction Company in Mumbai',
    description: 'Arsiwala Constructions (ACPL) is a commercial construction company in Mumbai, building RERA-registered high-rise residential and commercial spaces across Virar and the region.',
    h1: "Construction, Mumbai's Commercial Construction Company.",
  },
};

app.get('/business/:firm', (req, res, next) => {
  const firm = firms[req.params.firm];
  if (!firm) return next();
  const seo = firmSeoOverrides[req.params.firm] || {};
  res.render('firm', {
    title: seo.title || firm.name,
    description: seo.description || firm.tagline,
    h1: seo.h1,
    offeringsHeading: seo.offeringsHeading,
    firm,
  });
});

app.post('/api/enquiry', async (req, res) => {
  const { name, company: companyName, contact, division, message } = req.body;

  if (!name || !contact || !division) {
    return res.status(400).json({ ok: false, error: 'Name, contact, and division are required.' });
  }

  const entry = {
    name: String(name).trim(),
    company: companyName ? String(companyName).trim() : '',
    contact: String(contact).trim(),
    division: String(division).trim(),
    message: message ? String(message).trim() : '',
  };

  console.log('New enquiry received:', entry);

  try {
    await resend.emails.send({
      from: ENQUIRY_FROM_EMAIL,
      to: process.env.NOTIFY_EMAIL,
      subject: `New enquiry from ${entry.name} — ${entry.division}`,
      html: `
        <p><strong>Name:</strong> ${entry.name}</p>
        <p><strong>Company:</strong> ${entry.company || '—'}</p>
        <p><strong>Phone/Email:</strong> ${entry.contact}</p>
        <p><strong>Division:</strong> ${entry.division}</p>
        <p><strong>Message:</strong> ${entry.message || '—'}</p>
      `,
    });
  } catch (err) {
    console.error('Failed to send enquiry notification email:', err);
  }

  res.json({ ok: true });
});

// ---------------------------------------------------------------------------
// "Get a Quick Quote": short enquiry routed straight to the right sales team.
// ---------------------------------------------------------------------------
const escapeHtml = (v) => String(v == null ? '' : v)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const QUOTE_FILE_TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' };
const QUOTE_FILE_MAX_BYTES = 4 * 1024 * 1024;

app.post('/api/quick-quote', express.json({ limit: '7mb' }), async (req, res) => {
  const body = req.body || {};

  // Honeypot: real visitors never see or fill this field.
  if (body.website) return res.json({ ok: true });

  const route = quoteRouting.routeFor(String(body.need || ''));
  const industry = String(body.industry || '').trim().slice(0, 80);
  const location = String(body.location || '').trim().slice(0, 120);
  const name = String(body.name || '').trim().slice(0, 80);
  const phoneDigits = String(body.phone || '').replace(/\D/g, '');
  const phone = phoneDigits.length === 10 ? '91' + phoneDigits : phoneDigits;

  if (!route) return res.status(400).json({ ok: false, error: 'Please choose what you are looking for.' });
  if (!industry) return res.status(400).json({ ok: false, error: 'Please choose your industry.' });
  if (!location) return res.status(400).json({ ok: false, error: 'Please add your location.' });
  if (phone.length < 10 || phone.length > 13) return res.status(400).json({ ok: false, error: 'Please enter a valid phone number.' });

  let attachments;
  if (body.file && body.file.data) {
    const ext = QUOTE_FILE_TYPES[body.file.type];
    const bytes = Buffer.byteLength(String(body.file.data), 'base64');
    if (!ext) return res.status(400).json({ ok: false, error: 'Please upload a JPG, PNG, WEBP or PDF file.' });
    if (bytes > QUOTE_FILE_MAX_BYTES) return res.status(400).json({ ok: false, error: 'That file is too large. Please keep it under 4 MB.' });
    attachments = [{ filename: `reference.${ext}`, content: String(body.file.data) }];
  }

  const page = String(body.page || '').slice(0, 200);
  const prettyPhone = '+' + phone;
  console.log('New quick quote:', { need: route.label, team: route.team, industry, location, phone: prettyPhone, page, file: !!attachments });

  const to = [route.email];
  const cc = process.env.NOTIFY_EMAIL && process.env.NOTIFY_EMAIL !== route.email ? [process.env.NOTIFY_EMAIL] : undefined;

  try {
    const { error } = await resend.emails.send({
      from: ENQUIRY_FROM_EMAIL,
      to,
      cc,
      subject: `Quick quote: ${route.label} — ${location}`,
      attachments,
      html: `
        <h2 style="margin:0 0 12px">New quick quote for ${escapeHtml(route.team)}</h2>
        <p><strong>Looking for:</strong> ${escapeHtml(route.label)} <span style="color:#667">(${escapeHtml(route.hint)})</span></p>
        <p><strong>Industry:</strong> ${escapeHtml(industry)}</p>
        <p><strong>Location:</strong> ${escapeHtml(location)}</p>
        ${name ? `<p><strong>Name:</strong> ${escapeHtml(name)}</p>` : ''}
        <p><strong>Phone:</strong> <a href="tel:${prettyPhone}">${prettyPhone}</a>
           &nbsp;·&nbsp; <a href="https://wa.me/${phone}">Reply on WhatsApp</a></p>
        <p><strong>Reference file:</strong> ${attachments ? 'attached' : 'none'}</p>
        <p style="color:#667;font-size:13px">Sent from ${escapeHtml(page || 'essarsons.com')} via the Get a Quick Quote form.</p>
      `,
    });
    if (error) throw error;
  } catch (err) {
    console.error('Failed to send quick quote email:', err);
    return res.status(502).json({
      ok: false,
      error: 'We couldn’t send that just now. Please call or WhatsApp us and we’ll help right away.',
      phone: route.phone,
    });
  }

  res.json({ ok: true, team: route.team, phone: route.phone });
});

app.use((req, res) => {
  res.status(404).render('404', {
    title: 'Page Not Found',
    description: "The page you're looking for doesn't exist. Head back to the Essar Sons Group homepage.",
  });
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Running on port ${PORT}`));
}

module.exports = app;
