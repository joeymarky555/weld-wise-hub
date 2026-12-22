/* Trust page copy. Fields marked <span class="fill"> are for the site owner to complete before launch. */
window.WW = window.WW || {};
WW.trust = {
"about": {
  desc: "About Weld Wise Hub: an independent welding guide with plain-language advice on welders, equipment and safety gear, written by Abdul Hadi.",
  lede: "An independent welding guide, built to be easy to trust.",
  html: function (c) {
    var who = c.author ? '<a href="#author-abdul-hadi">' + c.author + '</a>' : 'our author';
    return '<h2>Who we are</h2><p>Weld Wise Hub is an independent welding guide. We explain welders, welding equipment and safety gear in plain language, so that people who weld in garages, farm shops and fabrication shops can choose the right setup and use it safely.</p>' +
    '<h2>Why we exist</h2><p>Welding gear is expensive, the jargon is thick, and a wrong choice can be dangerous as well as costly. We exist to cut through that. We turn specifications, standards and manufacturer documentation into guides that say what matters, what does not, and where each product falls short.</p>' +
    '<h2>What we stand for</h2><ul>' +
    '<li><b>Independent.</b> No brand pays to be on the page, and commissions never decide what we recommend.</li>' +
    '<li><b>Plain-spoken.</b> We answer the question first, then explain. Jargon gets translated, not repeated.</li>' +
    '<li><b>Safety first.</b> Protective gear comes before accessories, and our guidance follows ANSI Z49.1 and OSHA publications.</li>' +
    '<li><b>Open about sources.</b> We say where each fact comes from, and what we have not tested ourselves.</li></ul>' +
    '<h2>What we cover</h2><p>The site is organised around the way people actually buy and learn: <a href="#welders">welders</a> by process and by who they suit, <a href="#welding-equipment">welding equipment</a> and consumables, <a href="#welding-safety">welding safety gear</a>, the major <a href="#welding-brands">welding brands</a>, and <a href="#welding-guides">beginner guides</a> that explain how welding works.</p>' +
    '<h2>Who it is for</h2><p>Beginners buying a first welder, hobbyists and home garage builders, farm and ranch users who need dependable repairs on site, and small shops equipping a workspace. If you want a straight answer before you spend money, this site is for you.</p>' +
    '<h2>The person behind it</h2><p>Weld Wise Hub is written and edited by ' + who + ', an SEO and content writing professional with 4 years of experience in the United States domestic market, who also handles multiple projects in Canada. Read more on the <a href="#author-abdul-hadi">author page</a>.</p>' +
    '<h2>How we keep the lights on</h2><p>Some links on the site are affiliate links, and we may earn a commission when you buy through them, at no extra cost to you. They are always marked, and they do not change what we write. The details are on our <a href="#affiliate-disclosure">affiliate disclosure</a> page, and our <a href="#editorial-policy">editorial policy</a> and <a href="#review-methodology">review methodology</a> explain how pages are planned and checked.</p>' +
    '<h2>Get in touch</h2><p>Questions, feedback or a correction? We read every message. Use the <a href="#contact">contact page</a>.</p>';
  }
},
"contact": {
  desc: "Contact Weld Wise Hub with a question, feedback or a correction. Use the contact form.",
  lede: "Questions, feedback or a correction? We read every message.",
  html: function (c) {
    return '<div class="cgrid"><div><h2>Send us a message</h2>' +
    '<form id="contact-form" class="cform" novalidate>' +
    '<div class="fld"><label for="cf-name">Your name</label><input id="cf-name" name="name" type="text" autocomplete="name" required></div>' +
    '<div class="fld"><label for="cf-email">Email address</label><input id="cf-email" name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="none" required></div>' +
    '<div class="fld"><label for="cf-topic">What is it about?</label><select id="cf-topic" name="topic"><option>A question</option><option>Feedback on the site</option><option>A correction</option><option>A product suggestion</option><option>Something else</option></select></div>' +
    '<div class="fld"><label for="cf-page">Page address or title <span class="opt">(optional)</span></label><input id="cf-page" name="page" type="text" autocomplete="off"></div>' +
    '<div class="fld"><label for="cf-msg">Your message</label><textarea id="cf-msg" name="message" rows="6" required></textarea></div>' +
    '<div class="fld hp" aria-hidden="true"><label for="cf-web">Leave this field empty</label><input id="cf-web" name="website" type="text" tabindex="-1" autocomplete="off"></div>' +
    '<p class="fine">We use your details only to reply. See the <a href="#privacy-policy">privacy policy</a>.</p>' +
    '<button class="btn" type="submit">Send message</button><p id="cf-status" class="cf-status" role="status" aria-live="polite"></p></form></div>' +
    '<aside class="cside"><h2>Before you write</h2>' +
    '<p>Weld Wise Hub is written and edited by <a href="#author-abdul-hadi">' + (c.author || 'our author') + '</a>. We read every message and reply to questions, corrections and feedback as soon as we can.</p>' +
    '<h3>Helpful to include</h3><ul><li>The page address or title you are writing about.</li><li>What you think is wrong or missing, and a source if you have one.</li><li>For product questions, the exact model and where you saw it listed.</li></ul>' +
    '<p>For factual errors, see our <a href="#corrections">corrections policy</a>. We cannot give individual welding or safety advice. For that, follow your equipment manual, ANSI Z49.1 and a qualified instructor.</p></aside></div>';
  }
},
"affiliate-disclosure": {
  desc: "Affiliate disclosure for Weld Wise Hub. As an Amazon Associate I earn from qualifying purchases. How our affiliate links work.",
  lede: "Some links on this site are affiliate links. Here is what that means.",
  html: function (c) {
    return '<p class="callout"><b>As an Amazon Associate I earn from qualifying purchases.</b></p>' +
    '<h2>How our affiliate links work</h2><p>Weld Wise Hub is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a way for sites to earn advertising fees by advertising and linking to Amazon.com. When you click an affiliate link and buy a qualifying product, we may earn a commission. The price you pay does not change.</p>' +
    '<h2>Other affiliate programs</h2><p>Where we link to another retailer or a manufacturer program, we may also earn a commission on qualifying purchases. Links that earn a commission are marked on the page and carry a sponsored attribute, so readers and search engines can tell.</p>' +
    '<h2>What commissions do not change</h2><ul><li>Commissions do not decide which products we include or how we describe them.</li><li>We do not accept payment for placement in a guide.</li><li>Products are chosen on published specifications and the criteria in our <a href="#editorial-policy">editorial policy</a>.</li></ul>' +
    '<h2>Buying elsewhere</h2><p>You are never required to use our links. Some products, such as gas cylinders and specialist or industrial systems, are best bought from a local supplier or direct from a manufacturer, and our guides say so where that applies.</p>' +
    '<h2>Questions</h2><p>If anything about how we earn money is unclear, <a href="#contact">contact us</a>. See also our <a href="#disclaimer">disclaimer</a> and <a href="#privacy-policy">privacy policy</a>.</p>';
  }
},
"editorial-policy": {
  desc: "How Weld Wise Hub plans, writes and updates its welding guides, and how affiliate commissions are kept separate from recommendations.",
  lede: "How pages are planned, written, ranked and kept honest.",
  html:
  '<h2>Independence</h2><p>Editorial decisions are separate from commercial ones. A retailer or brand cannot buy a recommendation, a higher position or a changed description.</p>' +
  '<h2>How products are ranked</h2><ul><li>We start from the job: the metal, thickness, power supply, budget and experience level of the reader.</li><li>We compare published specifications such as input power, output range, duty cycle, weight, included parts and warranty terms.</li><li>We note trade-offs as plainly as strengths.</li></ul>' +
  '<h2>Sources</h2><p>We prefer manufacturer documentation, standards bodies and government safety publications. Where a figure comes from a source, the page says which one. If a figure cannot be verified, we leave it out.</p>' +
  '<h2>Safety content</h2><p>Safety guidance follows ANSI Z49.1 and OSHA publications, and is intended as a starting point. It does not replace training or your equipment manual.</p>' +
  '<h2>Updates and corrections</h2><p>Pages carry an updated date. Material changes are recorded as set out in our <a href="#corrections">corrections policy</a>.</p>'
},
"review-methodology": {
  desc: "How Weld Wise Hub evaluates welders and welding gear, and what we tested ourselves versus what comes from documentation.",
  lede: "What we tested ourselves, and what we took from documentation.",
  html:
  '<h2>Two kinds of evidence</h2><p>Every comparison on this site is based on one or both of these, and each page says which.</p>' +
  '<ul><li><b>Documentation-based.</b> The facts come from manufacturer manuals and specification sheets, standards and retailer listings. We do not describe how a product feels to use, and we do not publish star ratings or review counts.</li><li><b>Hands-on.</b> Only where we have used the product ourselves, and the page says so and describes what we did.</li></ul>' +
  '<h2>What we check before recommending a product</h2><ul><li>The exact model and version listed at the retailer, since specifications vary between versions.</li><li>Whether it is in stock and available in the United States.</li><li>That the specification we quote matches the manufacturer\'s own documentation.</li></ul>' +
  '<h2>What we leave out</h2><p>Prices change daily, so we do not print them. Links go to the current listing. We never invent test results, usage hours, counts or warranties.</p>'
},
"faq": {
  desc: "Answers to common questions about Weld Wise Hub: who writes the guides, how we review welders, how the site earns money, and basic welding questions.",
  lede: "Straight answers about the site, how we review welders, and a few welding basics.",
  html: '<h2>About Weld Wise Hub</h2><div class="faq"><details><summary>Is Weld Wise Hub independent?</summary><p>Yes. No manufacturer or retailer pays for a place in a guide, a higher position or a changed description. Some links earn us a commission when you buy, they are marked, and they do not change which products we include.</p></details><details><summary>Who writes the guides?</summary><p><a href="#author-abdul-hadi">Abdul Hadi</a> writes and edits every guide on the site. His page explains his background and what he does.</p></details><details><summary>How does the site make money?</summary><p>Through affiliate links. When you buy through one, the retailer may pay us a commission at no extra cost to you. As an Amazon Associate we earn from qualifying purchases. The <a href="#affiliate-disclosure">affiliate disclosure</a> has the full statement.</p></details><details><summary>Do you sell welding equipment?</summary><p>No. We do not stock, ship or sell anything. Product links take you to the retailer&rsquo;s own listing, and the retailer handles the order, delivery and returns.</p></details><details><summary>Will you add more guides?</summary><p>Yes. New guides are added as they are published, and each one follows the same <a href="#editorial-policy">editorial policy</a>.</p></details></div><h2>Reviews and recommendations</h2><div class="faq"><details><summary>Do you test the products yourselves?</summary><p>Our guides work from manufacturer manuals, specification sheets and published standards. Hands-on use is the exception, and a page says so only where we have actually handled the product. The <a href="#review-methodology">review methodology</a> explains both kinds of evidence.</p></details><details><summary>How do you decide what to recommend?</summary><p>We start from the job: the metal, its thickness, your power supply, your budget and your experience. Then we compare published specifications such as input power, output range, duty cycle, weight, included parts and warranty terms, and we note trade-offs as plainly as strengths.</p></details><details><summary>Why are there no star ratings or prices?</summary><p>Star ratings imply a testing process we do not run, so we leave them out. Prices change daily, so we do not print them. Our links go to the current listing, where you can see the live price.</p></details><details><summary>What if a specification does not match the retailer&rsquo;s listing?</summary><p>Specifications can differ between versions of the same machine. We check the exact model and version before recommending it, but always confirm the details against the listing and the manual before you buy. If you find a mismatch, tell us through the <a href="#contact">contact form</a>.</p></details><details><summary>How do I know a page is up to date?</summary><p>Each page carries an updated date. When a correction changes a recommendation or a safety point, we add a short note saying what changed.</p></details><details><summary>What do you do when you find a mistake?</summary><p>We check the claim against the original source, fix the page and change its updated date. The <a href="#corrections">corrections policy</a> sets out the steps.</p></details></div><h2>Welding basics we are often asked about</h2><div class="faq"><details><summary>Which welder is best for a beginner?</summary><p>It depends on the metal, its thickness, the power you have available and the work you want to do. Many beginners start with MIG or flux-core because they are generally easier to pick up than TIG or stick, but the right choice is the one that suits your job. A qualified instructor can help you decide.</p></details><details><summary>What is duty cycle?</summary><p>Duty cycle is how many minutes in a ten-minute period a welder can run at a given output before it needs to cool. It only means something alongside the amperage it was rated at, so read the two together.</p></details><details><summary>Do I need a 240V outlet?</summary><p>Not always. Some welders run on 120V, some need 240V and some accept either. Your machine&rsquo;s manual states the input it needs and the breaker size to use. For anything about your wiring, ask a licensed electrician.</p></details><details><summary>Which lens shade should I use?</summary><p>The right shade depends on the process and the arc current. Use the <a href="#welding-tools">lens shade finder</a>, which shows the range from the OSHA eye-protection fact sheet, and follow your helmet maker&rsquo;s guidance.</p></details><details><summary>What protective gear do I need?</summary><p>At a minimum, a welding helmet with the right lens, safety glasses under it, welding gloves, flame-resistant clothing that covers your skin, and good ventilation. Our safety guidance follows ANSI Z49.1 and OSHA publications and is a starting point, not a substitute for training.</p></details><details><summary>Can you tell me which settings to use for my job?</summary><p>No. We cannot give individual welding or safety advice. Follow your equipment manual and ANSI Z49.1, and ask a qualified instructor or an experienced welder for help with your specific job.</p></details></div><h2>Using the site</h2><div class="faq"><details><summary>How do I contact you?</summary><p>Use the <a href="#contact">contact form</a>. It is the only way to reach us, and we read every message. We cannot give individual welding or safety advice, but we do reply to questions, corrections and feedback.</p></details><details><summary>Do you collect my data or use cookies?</summary><p>We do not run accounts, and the site sets no advertising or analytics cookies. The contact form is the only place we collect anything from you. When you click an affiliate link, the retailer may set its own cookies. The <a href="#privacy-policy">privacy policy</a> has the details.</p></details><details><summary>Can I rely on the safety information here?</summary><p>Treat it as general guidance. Welding carries real risks, including electric shock, fire, burns, fumes and arc radiation, and the <a href="#disclaimer">disclaimer</a> explains the limits of what a website can tell you. Your equipment manual and proper training always come first.</p></details></div><p class="faq-end">Did not find your answer? <a href="#contact">Send us a message</a> and we will reply.</p>'
},
"corrections": {
  desc: "Found a mistake on Weld Wise Hub? How to report it and how we fix and record corrections.",
  lede: "If something on this site is wrong, tell us and we will fix it.",
  html: function (c) {
    return '<h2>Report an error</h2><p>' + 'Use the <a href="#contact">contact form</a>' + ' with the page address and what needs changing. A source helps.</p>' +
    '<h2>What happens next</h2><ul><li>We check the claim against the original source.</li><li>Factual errors are corrected on the page and the updated date changes.</li><li>For material changes, such as a changed recommendation or a safety fix, we add a short note on the page saying what changed.</li></ul>';
  }
},
"privacy-policy": {
  desc: "Privacy policy for Weld Wise Hub: what information we collect, cookies, third-party services and how we use your information.",
  lede: "What information this site handles, and what we do with it.",
  html: function (c) {
    var how = 'our <a href="#contact">contact form</a>';
    return '<p class="fine">Last updated: December 22, 2026</p>' +
    '<p>This policy explains what personal information Weld Wise Hub ("we", "us") collects when you visit this website, how we use it, and the choices you have. By using the site you accept this policy.</p>' +
    '<h2>Information we collect</h2><ul><li><b>Information you send us.</b> If you use the contact form, we receive your name, email address and message, plus anything else you choose to include.</li><li><b>Technical information.</b> Like most websites, our web host records basic request data in server logs, such as IP address, browser type, the pages requested and the time of the request. We use it to keep the site running and secure.</li></ul><p>We do not run user accounts or ask you to register, and we do not knowingly collect sensitive personal information.</p>' +
    '<h2>Cookies and tracking technologies</h2><p>This site does not set advertising or analytics cookies. If we add analytics or similar tools in future, we will update this page and describe them before they go live.</p><p>Affiliate links are different. When you click one and visit a retailer such as Amazon, that retailer may set its own cookies or similar identifiers so it can credit us for a qualifying purchase. We do not control those cookies. You can block or delete cookies in your browser settings.</p>' +
    '<h2>Third-party services</h2><ul><li><b>Retailers and affiliate programs.</b> Amazon and other retailers we link to receive information about your visit once you leave this site, under their own privacy policies.</li><li><b>Web hosting.</b> Our host stores the site and its server logs.</li><li><b>Contact form delivery.</b> Messages sent through the form are passed to our email or form-handling provider so that we can read them.</li></ul><p>Pages and fonts on this site are served from the same domain, so loading them does not send your details to other companies.</p>' +
    '<h2>How we use your information</h2><ul><li>To reply to your messages and fix problems you report.</li><li>To operate, secure and improve the site.</li><li>To meet legal obligations.</li></ul><p>We do not sell your personal information and we do not use it for automated decision-making.</p>' +
    '<h2>How long we keep it</h2><p>We keep messages for as long as needed to deal with your request and keep a record of corrections, then delete them. Server logs are kept by our host for a limited period.</p>' +
    '<h2>Your choices and rights</h2><p>Depending on where you live, you may have the right to ask what we hold about you, to have it corrected or deleted, and to object to or restrict how we use it. To make a request, contact us through ' + how + '. You can also complain to your local data protection authority.</p>' +
    '<h2>Children</h2><p>This site is intended for adults and is not directed at children under 13. We do not knowingly collect information from children.</p>' +
    '<h2>Security</h2><p>We take reasonable steps to protect information, but no method of transmission or storage is completely secure.</p>' +
    '<h2>Changes to this policy</h2><p>We may update this policy from time to time. The date at the top shows when it last changed.</p>' +
    '<h2>Contact</h2><p>Questions about this policy: ' + how + '.</p>';
  }
},
"terms": {
  desc: "Terms and conditions for using Weld Wise Hub: website usage rules, intellectual property, limitation of liability and external links.",
  lede: "The rules for using this website.",
  html: function (c) {
    return '<p class="fine">Last updated: December 22, 2026</p>' +
    '<p>By using Weld Wise Hub you agree to these terms. If you do not agree, please do not use the site.</p>' +
    '<h2>Website usage rules</h2><p>You may use the site for your own personal, non-commercial information. You agree not to:</p><ul><li>Use the site in a way that breaks any law or the rights of others.</li><li>Try to gain unauthorised access to the site, its servers or other users\' data.</li><li>Interfere with the site\'s operation, including by sending automated or abusive traffic.</li><li>Copy, scrape or republish the site at scale without our written permission.</li></ul>' +
    '<h2>Information only, not advice</h2><p>Content is general information. It is not professional, engineering, legal or safety advice. Welding is hazardous, so follow your equipment manual, ANSI Z49.1 and local rules, and get proper training. See our <a href="#disclaimer">disclaimer</a>.</p>' +
    '<h2>Intellectual property and copyright</h2><p>The text, layout, design, graphics and other content on this site belong to Weld Wise Hub or its licensors and are protected by copyright and other laws. You may view the site and share a link to any page. You may quote short excerpts with credit and a link back. You may not otherwise copy, reproduce, modify or distribute the content without our written permission. Product names, logos and trademarks belong to their owners and appear only to identify the products.</p>' +
    '<h2>Affiliate links</h2><p>Some links on the site are affiliate links, and we may earn a commission on qualifying purchases at no extra cost to you. See our <a href="#affiliate-disclosure">affiliate disclosure</a>.</p>' +
    '<h2>External links</h2><p>The site links to retailers, manufacturers and other websites. We do not control those sites, do not endorse everything on them and are not responsible for their content, availability, products or privacy practices. Any purchase from a third party is a transaction between you and that seller, under that seller\'s terms.</p>' +
    '<h2>Limitation of liability</h2><p>The site and its content are provided "as is" and "as available", without warranties of any kind, to the fullest extent permitted by law. To the fullest extent permitted by law, Weld Wise Hub and its owners will not be liable for any loss, damage or injury, whether direct, indirect, incidental or consequential, arising from your use of the site or reliance on its content, or from any product you buy or use after reading it. Nothing in these terms limits liability that cannot be limited by law.</p>' +
    '<h2>Changes to the site and these terms</h2><p>We may change or remove content and update these terms at any time. The date at the top shows when they last changed. Continued use of the site means you accept the updated terms.</p>' +
    '<h2>Governing law</h2><p>These terms are governed by the laws of the jurisdiction in which the site operator is based, without regard to conflict-of-law rules.</p>' +
    '<h2>Contact</h2><p>Questions about these terms? Use our <a href="#contact">contact page</a>.</p>';
  }
},
"disclaimer": {
  desc: "Disclaimer for Weld Wise Hub: product information accuracy, pricing and availability, informational recommendations and no guarantee of results.",
  lede: "Please read this before you rely on anything on this site.",
  html: function (c) {
    return '<p class="fine">Last updated: December 22, 2026</p>' +
    '<h2>Product information accuracy</h2><p>We work to keep product information accurate, using manufacturer documentation and published specifications. Manufacturers change models, parts and specifications without notice, and errors can still occur. Always confirm the exact model, specifications, included parts and compatibility on the manufacturer\'s or retailer\'s own page before you buy.</p>' +
    '<h2>Pricing and availability may change</h2><p>Prices, discounts, shipping options and stock change often and can differ by seller and location. We do not publish prices, and anything shown at a retailer\'s site at the time you click is what applies.</p>' +
    '<h2>Product recommendations are informational</h2><p>Our guides, comparisons and picks are general information based on our own criteria. They are not a substitute for your own research, and what suits one welder or workshop may not suit another. Some links on this site are affiliate links, as described in our <a href="#affiliate-disclosure">affiliate disclosure</a>.</p>' +
    '<h2>No guarantee of product results</h2><p>We do not guarantee that any product will perform as described, meet your needs, or give a particular result. Weld quality, performance and durability depend on the machine, the materials, settings, technique and conditions, and on the person using them.</p>' +
    '<h2>Welding safety</h2><p>Welding involves risks including electric shock, fire, burns, fumes, gases and arc radiation. Safety information on this site is general and is no replacement for training, your equipment manual, the manufacturer\'s instructions, ANSI Z49.1, OSHA guidance and local regulations. Use protective equipment suited to your work, and consult a qualified professional if you are unsure.</p>' +
    '<h2>Third-party content and links</h2><p>We are not responsible for the content, products, services or practices of other websites we link to.</p>' +
    '<h2>Limitation of liability</h2><p>To the fullest extent permitted by law, we are not liable for loss, damage or injury arising from use of this site or reliance on its content. See our <a href="#terms">terms and conditions</a>.</p>' +
    '<h2>Questions</h2><p>If you spot something inaccurate, <a href="#contact">contact us</a> or read our <a href="#corrections">corrections policy</a>.</p>';
  }
}
};
