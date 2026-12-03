import { collection, config, fields, singleton } from '@keystatic/core';

/**
 * Pregio Crest CMS (Keystatic). Editors use /keystatic to add homes, reports and founders.
 * Content is stored as JSON in /content and committed to the repository.
 *
 * - Local development: storage "local" (edits write straight to /content).
 * - Production: set KEYSTATIC_GITHUB_REPO (owner/name) plus the Keystatic GitHub App
 *   variables (see README). Editors then sign in with GitHub and each save is a commit,
 *   which triggers a redeploy.
 *
 * Rules enforced by the schema itself:
 * - There is no price field. Every home shows "Price on request".
 * - There is no exact-address field. Only the location area, which members alone see.
 */

const githubRepo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}` | undefined;

const img = (label: string, description?: string) =>
  fields.image({ label, description, directory: 'public/assets/img', publicPath: '/assets/img/' });

const placeholderHint = 'Text in [square brackets] is shown highlighted in gold as a placeholder.';

export default config({
  storage: githubRepo ? { kind: 'github', repo: githubRepo } : { kind: 'local' },
  ui: {
    brand: { name: 'Pregio Crest' },
    navigation: {
      'The Collection': ['properties', 'collectionSettings'],
      Research: ['reports'],
      'The firm': ['founders', 'site', 'legal'],
    },
  },
  collections: {
    properties: collection({
      label: 'Homes (Signature Collection)',
      path: 'content/properties/*',
      slugField: 'code',
      format: { data: 'json' },
      columns: ['code', 'locationArea'],
      schema: {
        code: fields.slug({
          name: { label: 'Collection number', description: 'For example 1.10' },
          slug: { label: 'Web address', description: 'For example no-1-10. Becomes /collection/no-1-10.' },
        }),
        name: fields.text({ label: 'Property name', description: placeholderHint }),
        assetClass: fields.select({
          label: 'Asset class',
          options: [
            { label: 'Hillside Estates', value: 'hillside' },
            { label: 'Lakeside Enclaves', value: 'lakeside' },
            { label: 'Forest-Edge Retreats', value: 'forest-edge' },
          ],
          defaultValue: 'hillside',
        }),
        cardImage: img('Card image', 'Shown publicly on the Collection grid.'),
        cardAlt: fields.text({ label: 'Card image description (alt text)', validation: { length: { min: 1 } } }),
        published: fields.checkbox({ label: 'Published', defaultValue: false }),
        sample: fields.checkbox({
          label: 'Sample entry',
          description: 'While any published home is a sample, the Collection shows a "Sample entries shown" note.',
          defaultValue: false,
        }),
        dossier: fields.object(
          {
            title: fields.text({ label: 'Title' }),
            environment: fields.text({ label: 'Environment' }),
            site: fields.text({ label: 'Site' }),
            ownershipCost: fields.text({ label: 'Ownership cost' }),
          },
          { label: 'Dossier summary (public)' },
        ),
        // ---- Members only: never sent to visitors who are not signed in ----
        locationArea: fields.text({
          label: 'Location area (members only)',
          description: 'A general area such as "Coonoor, Nilgiris". Never the exact address.',
        }),
        facts: fields.text({ label: 'Card facts line (members only)', description: 'For example: Heritage bungalow · 4 acres · 6,000 sq ft built' }),
        headline: fields.text({ label: 'Story headline (members only)' }),
        story: fields.array(fields.text({ label: 'Paragraph', multiline: true }), {
          label: 'Story (members only)',
          description: 'The first paragraph is set larger. 150–250 words in total. Calm, factual, no superlatives.',
          itemLabel: (p) => p.value.slice(0, 60) || 'Paragraph',
        }),
        builtArea: fields.text({ label: 'Built area (members only)' }),
        landArea: fields.text({ label: 'Land (members only)' }),
        setting: fields.text({ label: 'Setting (members only)' }),
        nearestCity: fields.object(
          { name: fields.text({ label: 'City' }), distance: fields.text({ label: 'Distance' }) },
          { label: 'Nearest city (members only)' },
        ),
        nearestAirport: fields.object(
          { name: fields.text({ label: 'Airport' }), distance: fields.text({ label: 'Distance' }) },
          { label: 'Nearest airport (members only)' },
        ),
        gallery: fields.array(
          fields.object({ image: img('Image'), alt: fields.text({ label: 'Description (alt text)' }) }),
          { label: 'Gallery (members only)', itemLabel: (p) => p.fields.alt.value || 'Image' },
        ),
      },
    }),
    reports: collection({
      label: 'Research reports',
      path: 'content/reports/*',
      slugField: 'title',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        kind: fields.text({ label: 'Kind', description: 'For example: Annual study, Survey' }),
        edition: fields.text({ label: 'Edition' }),
        summary: fields.text({ label: 'Summary', multiline: true }),
        meta: fields.text({ label: 'Page count · publication month' }),
        cover: img('Cover image'),
        file: fields.file({
          label: 'Report PDF',
          description: 'Stored privately. Delivered only through a short-lived signed link after the download form.',
          directory: 'private/reports',
          publicPath: '',
        }),
        order: fields.integer({ label: 'Order on the page', defaultValue: 1 }),
      },
    }),
    founders: collection({
      label: 'Founders',
      path: 'content/founders/*',
      slugField: 'name',
      format: { data: 'json' },
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        role: fields.text({ label: 'Title' }),
        bio: fields.text({ label: 'Short bio (60–90 words)', multiline: true }),
        photo: fields.image({ label: 'Portrait', directory: 'public/assets/img/founders', publicPath: '/assets/img/founders/' }),
        linkedin: fields.text({ label: 'LinkedIn URL' }),
        order: fields.integer({ label: 'Order on the page', defaultValue: 1 }),
      },
    }),
  },
  singletons: {
    collectionSettings: singleton({
      label: 'Collection settings',
      path: 'content/collection',
      format: { data: 'json' },
      schema: {
        number: fields.integer({ label: 'Collection number', defaultValue: 1 }),
        title: fields.text({ label: 'Title', defaultValue: 'Collection No. 1' }),
      },
    }),
    site: singleton({
      label: 'Site settings',
      path: 'content/site',
      format: { data: 'json' },
      schema: {
        name: fields.text({ label: 'Name' }),
        tagline: fields.text({ label: 'Tagline' }),
        promise: fields.text({ label: 'Brand promise' }),
        contact: fields.object(
          {
            address: fields.array(fields.text({ label: 'Line' }), { label: 'Office address', itemLabel: (p) => p.value }),
            phone: fields.text({ label: 'Phone (with +91)' }),
            email: fields.text({ label: 'Email' }),
            whatsapp: fields.text({ label: 'WhatsApp link', description: 'https://wa.me/<number>' }),
            hours: fields.text({ label: 'Hours' }),
            mapEmbed: fields.text({ label: 'Google Maps embed URL' }),
            privacyEmail: fields.text({ label: 'Privacy email' }),
            grievanceOfficer: fields.text({ label: 'Grievance Officer (name, email)' }),
          },
          { label: 'Contact' },
        ),
        rera: fields.array(fields.text({ label: 'RERA number' }), { label: 'RERA agent registrations', itemLabel: (p) => p.value }),
        social: fields.object(
          { linkedin: fields.text({ label: 'LinkedIn' }), instagram: fields.text({ label: 'Instagram' }) },
          { label: 'Social links' },
        ),
        responseTime: fields.text({ label: 'Response-time promise', description: 'Shown in form confirmations, e.g. "two working days".' }),
      },
    }),
    legal: singleton({
      label: 'Legal pages',
      path: 'content/legal',
      format: { data: 'json' },
      schema: {
        noticeVersion: fields.text({
          label: 'Privacy notice version',
          description: 'Stored with every consent record. Change it whenever the privacy notice changes.',
        }),
        privacy: fields.object(
          { title: fields.text({ label: 'Title' }), paragraphs: fields.array(fields.text({ label: 'Paragraph', multiline: true }), { label: 'Text' }) },
          { label: 'Privacy policy' },
        ),
        terms: fields.object(
          { title: fields.text({ label: 'Title' }), paragraphs: fields.array(fields.text({ label: 'Paragraph', multiline: true }), { label: 'Text' }) },
          { label: 'Terms of use' },
        ),
        disclaimer: fields.object(
          { title: fields.text({ label: 'Title' }), paragraphs: fields.array(fields.text({ label: 'Paragraph', multiline: true }), { label: 'Text' }) },
          { label: 'Disclaimer' },
        ),
      },
    }),
  },
});
