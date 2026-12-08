import {siteIdentity} from './site-identity.mjs';
const contactLink=['Email '+siteIdentity.contact,'mailto:'+siteIdentity.contact];
// Preview disclosure, not a production legal approval or a claim of verified identity.
// No invented email, company registration, jurisdiction, or third-party advertising.
const issues='https://github.com/garrison2025/Audio_Effects_Studio/issues';
const repository='https://github.com/garrison2025/Audio_Effects_Studio';
export const supportContent={
 '/about/':{
  intro:'A shared, browser-local workbench for editing, remixing, analysing and visualising audio.',
  sections:[
   {title:'What the studio does',body:['Choose an existing local file or generate an original synthetic example. Adjust effects, compare the source and result, and download a separate copy. Quick and Studio modes share the same editing session. The 23 tool workspaces cover remix, effects, analysis and editing.'],links:[['Browse the tools','/tools/'],['Start with slowed and reverb','/']]},
   {title:'How processing works',body:['Audio is decoded by browser capabilities and processed by local DSP, including bounded workers where appropriate. MP3 output uses the separately distributed lamejs encoder. Synthetic ambience and procedural audio are created by the project; they do not reproduce an actual venue or commercial recording.']},
   {title:'Quality and limitations',body:['Tempo, musical key and vocal pitch detection are estimates. Pitch-preserving time stretching and pitch correction can introduce artifacts. File size, available memory, encoding and device capability affect the formats and durations that can be used. Compare results by listening before relying on them.']},
   {title:'Development changes',body:['The public repository records changes to the local workbench, tool content and quality checks. Inspect dated commit history and CI evidence rather than relying on a claimed release date. Example processing revisions are derived from shipped code and the pinned dependency lockfile; reference tones are generated, not recorded music.'],links:[['Source change history',repository+'/commits/main/'],['Automated test history',repository+'/actions']]},
   {title:'Project and technical references',body:['This independent development preview is maintained through the project repository. Source changes and test history can be inspected there; passing automated tests is not a guarantee of every browser or device. The owner has supplied the contact address below. Final operator details and production legal review remain pending.'],links:[['Project repository',repository],['Web Audio API reference','https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API'],['Encoder license information','/vendor/LICENSES.txt'],['Download corresponding encoder source and license texts','/vendor/lamejs-source.tgz'],['Contact and issue reporting','/contact/'],contactLink]}
  ]
 },
 '/contact/':{
  intro:'Report problems with the preview without sharing private audio or identifying information.',
  sections:[
   {title:'Technical feedback',body:['Use the public project issue tracker to describe reproducible bugs, usability problems and feature feedback. The tracker is hosted by GitHub and submissions may be visible to other people; GitHub has its own privacy terms.'],links:[['Open the public issue tracker',issues]]},
   {title:'What to include',body:['Include the tool URL, browser name and version, operating system, the steps to reproduce the problem, the expected result and the actual result. Use an original synthetic example when possible. Do not attach personal recordings, unreleased music, filenames containing personal information, credentials, or complete project backups. Redact screenshots before sharing.']},
   {title:'Private and copyright inquiries',body:['For private support, privacy or copyright inquiries, use the contact email provided by the site owner. Email delivery has not yet been independently tested. The public tracker is not suitable for confidential notices or personal information. Do not attach private recordings or sensitive documents unless requested through an appropriate secure channel.'],links:[contactLink,['Copyright policy','/copyright/'],['Privacy policy','/privacy/']]}
  ]
 },
 '/privacy/':{
  intro:'This policy describes the current no-advertising development preview, not a future advertising-enabled service.',
  sections:[
   {title:'Audio and microphone',body:['Selecting, decoding, processing, playing and exporting audio takes place in the browser. The preview does not provide a server-side file conversion or public upload service. Microphone access is optional and requires an explicit user action and browser permission; permissions can be changed in browser or operating-system settings. Use headphones for live monitoring and stop it when finished.']},
   {title:'Local browser storage',body:['Settings, preferences and reusable recipes can be kept in local storage. Audio projects are saved to IndexedDB only when the user explicitly saves a project containing audio. The service worker stores public application resources for offline use, not user audio. Local project backups and exported files are separate downloads. Browser data can be cleared or evicted; keep your own backup outside the browser.']},
   {title:'Delete local information',body:['Use the local project library to remove individual saved projects or clear the library. Clearing site data in your browser also removes local preferences, caches and saved projects for that site. Deleting a local project does not delete separate downloads already saved on your device. There is no cloud project account to synchronise or recover deleted files.']},
   {title:'Network and hosting',body:['The host serves application pages and assets and may process ordinary network request metadata such as IP address and request headers under its own service practices. Local processing does not mean that visiting a website produces no network traffic. The preview does not install advertising, analytics, tracking pixels or third-party conversion scripts. External links are optional; the destination service applies its own policies.']},
   {title:'Future advertising and analytics',body:['Advertising and third-party analytics are disabled. Any future deployment must have updated disclosures, appropriate consent handling and a verified separation between advertising and the trusted audio editor. This preview does not claim that such a deployment is already configured or approved.']},
   {title:'Contact and changes',body:['For privacy inquiries use the owner-provided contact email. See the contact page for non-confidential technical feedback. This disclosure will need review before production release or changes to data handling.'],links:[contactLink,['Contact','/contact/'],['Project source and revision history',repository]]}
  ]
 },
 '/terms/':{
  intro:'These preview-use terms describe the current tool behaviour and limitations; production terms and operator details remain subject to review.',
  sections:[
   {title:'Permission to use source material',body:['Use only audio, artwork and other input that you own or have permission to process. You are responsible for obtaining the rights needed for the intended use, including publishing, distribution or commercial use. Changing tempo, pitch or effects does not remove existing copyright or other rights.'],links:[['Copyright policy','/copyright/']]},
   {title:'Non-destructive workflow and backups',body:['Download results as separate files and keep originals and external backups. Local storage may be cleared by your browser. Do not use the local library as the sole archive of important recordings. Check the resulting file and its format before using it in another application.']},
   {title:'Preview limitations',body:['This preview is experimental. Analysis is approximate, some processing can introduce audible artifacts, and certain browsers or devices may not support particular formats or microphone functions. Resource limits may reject long files rather than risk exhausting memory. The project does not guarantee uninterrupted availability, a specific sound quality or fitness for a particular purpose.']},
   {title:'Responsible use',body:['Do not use the tools to violate others’ rights, misrepresent audio provenance or compromise another user’s privacy. The site provides no public music library, streaming extraction service or licence to redistribute third-party content. No health or therapeutic result is promised by tuning or audio processing.']},
   {title:'Third-party software rights',body:['Nothing in these terms restricts rights granted by the LGPL or other applicable open-source licenses, including modification of the licensed library and reverse engineering for debugging modifications to it. The MP3 encoder is distributed separately with its corresponding source and license texts.'],links:[['Encoder license information','/vendor/LICENSES.txt'],['Download corresponding source','/vendor/lamejs-source.tgz']]},
   {title:'Preview and future changes',body:['The preview currently requires no payment or account. The production operator and legal jurisdiction remain subject to review. Contact details have been supplied by the site owner. These terms are not a substitute for that review.'],links:[['Privacy policy','/privacy/'],['Contact','/contact/']]}
  ]
 },
 '/copyright/':{
  intro:'Audio processing does not confer rights to music, recordings, artwork or other third-party material.',
  sections:[
   {title:'Your files and permissions',body:['You must have the relevant permissions to process and use source material. A remixed, slowed, pitched or reversed recording may still contain protected material. Obtain any necessary rights before sharing or commercial use; an exported file is not a copyright clearance.']},
   {title:'No public song library',body:['The preview does not host a catalog of songs, accept public user audio uploads or download tracks from streaming services. Audio is processed locally, and results are saved by the user. Do not use the public technical issue tracker to distribute protected recordings.']},
   {title:'Original demonstration material',body:['Tool examples and synthetic impulse responses are procedurally generated for the project. They are not samples of copyrighted commercial songs or recordings of real venues. Third-party software is separately identified, including the MP3 encoder and its corresponding source and licence materials.'],links:[['Encoder license information','/vendor/LICENSES.txt'],['Project source',repository]]},
   {title:'Rights concerns and reporting',body:['For rights concerns, use the owner-provided contact email and describe the issue without including unnecessary sensitive documents. Before production release, reporting procedures must be reviewed. Do not disclose private identity documents, claim evidence, addresses or sensitive contact information through a public issue.'],links:[contactLink,['Contact information','/contact/']]}
  ]
 }
};
