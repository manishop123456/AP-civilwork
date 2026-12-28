// Everything the client may want to edit lives here.

export const BRAND = 'APCIVILWORKS';
export const EMAIL = 'info.apcivilworks@gmail.com';
// The enquiry form opens WhatsApp to this number (country code first, digits only). The number is not printed on the site.
export const WHATSAPP = '919821114763';
// Phone number on the Contact page. On a phone, tapping it starts a call.
export const PHONE = '+91 95716 10763';
export const FOUNDER = 'Amarsingh Kumavat';

// Marble on the 3D logo: 'makrana' (white, as in the client's logo) or 'portoro' (black with gold veins).
// The light themes always use the dark stone, as white would disappear into the page.
export const LOGO_STONE = 'makrana';

// Completed projects, in the order of the company profile. The 3D hall shows them in this order too.
// id (photo is img/<id>.jpg), name, developer, area, stop on the line
export const PROJECTS = [
["onebkc", "One BKC", "Radius Developers", "BKC", "BKC"],
["zinnia", "Zinnia CHS", "Prince Care Realty", "Mahim West", "Mahim"],
["ibsnor", "Ibsnor", "Radius Developers", "Santacruz West", "Santacruz"],
["seamount", "Sea Mount", "Lodha Developers", "", "Other sites"],
["vashu", "Vashu Kamal", "The Wadhwa Group", "Bandra West", "Bandra"],
["imperial", "Imperial Heights", "Radius Developers", "", "Other sites"],
["anmol", "Anmol Fortune", "The Wadhwa Group", "Goregaon West", "Goregaon"],
["capital", "The Capital", "The Wadhwa Group", "BKC", "BKC"],
["signature", "Signature Island", "Sunteck Realty", "BKC", "BKC"],
["suntecity", "Sunteck City", "Sunteck Realty", "Ram Mandir", "Ram Mandir"],
["patelhyd", "Patel Engineering Office, Hyderabad", "Patel Engineering", "", "Beyond Mumbai"],
["patelmum", "Patel Engineering Office, Mumbai", "Patel Engineering", "Jogeshwari", "Jogeshwari"],
["lnt", "L&T Knowledge City", "Larsen & Toubro", "Vadodara, Gujarat", "Beyond Mumbai"],
["ncp", "NCP", "Lodha Developers", "Wadala", "Wadala"],
["reliance", "Reliance Guest House", "Reliance Industries", "Nagothane", "Beyond Mumbai"],
["rna", "RNA, Milat Nagar", "RNA Builders", "Andheri West", "Andheri"],
["omnivash", "Om Nivash", "The Wadhwa Group", "Juhu", "Juhu"],
["karmvir", "Karmvir Group project", "Karmvir Group", "Goregaon East", "Goregaon"],
["woodstock", "Woodstock Gardens", "Woodstock Group", "Juhu", "Juhu"],
["somaiya", "Somaiya Hostel", "Mehta Jaising Builders", "", "Other sites"],
["patelchambers", "Patel Chambers", "Patel Engineering", "Fort", "Fort"],
["silverarch", "Silver Arch", "", "Nepean Sea Road", "Nepean Sea Road"],
["south25", "25 South", "", "Prabhadevi", "Prabhadevi"],
["savana", "Savana", "Viceroy Properties", "Kandivali", "Kandivali"],
["verve", "Verve", "Kolte Patil Developers", "Goregaon West", "Goregaon"],
["evara", "Evara", "Kolte Patil Developers", "Borivali West", "Borivali"],
["alora", "Alora", "Kolte Patil Developers", "Santacruz East", "Santacruz"],
["luma", "Luma", "Dynamix Group", "Andheri East", "Andheri"],
["tagore", "96 Tagore", "Notandas Realty", "Santacruz", "Santacruz"],
["casapali", "Casa Pali", "Notandas Realty", "Bandra West", "Bandra"],
["bkc28", "BKC 28", "Shapoorji Pallonji Group", "Bandra East", "Bandra"]];
// The stops of the area filter, along the railway line
export const STOPS = ["Borivali","Kandivali","Goregaon","Ram Mandir","Jogeshwari","Andheri","Juhu","Santacruz","Bandra","BKC","Mahim","Prabhadevi","Wadala","Nepean Sea Road","Fort","Beyond Mumbai","Other sites"];
// Projects whose only photos carry a property-portal watermark. They show a marble name tile instead.
// When a clean photo arrives, save it as img/<id>.jpg and take the id out of this list.
export const NO_PHOTO = [];
// More photos of one project, shown when its row is opened: img/<id>/<n>.webp and a small <n>-s.webp
export const GALLERY = {tagore: [
'Stone-faced columns and planters at the entrance',
'Boundary wall with the building name',
'Lobby with the reception wall and marble floor',
'Reception wall and lit display niche',
'Drop-off court with banded stone paving',
'Column with a cut diamond pattern']};

// Ongoing projects, from the client's list. id (photo is img/ongoing/<id>.jpg), name, developer, area
export const ONGOING = [
["alora", "Alora", "Kolte Patil Developers", "Santacruz East"],
["zeus", "Zeus Housing Company", "MJ Shah Group", "Lower Parel East"],
["k2courtyard", "K-2 Courtyard", "MS Realty Developers", "Kalina"],
["centrio", "Centrio Lifespace", "MJ Shah Group", "Govandi"],
["esquina", "Esquina", "MS Realty Developers", "Andheri West"],
["luma", "Luma", "Dynamix Group", "Airport, Andheri East"],
["viceroy", "Viceroy Prive", "Viceroy Properties LLP", "Kandivali East"],
["notan", "Notan House", "Notandas Realty", "Vile Parle West"],
["sumer", "Sumer Prime", "Sumer Group", "Lower Parel"],
["marwah", "Marwah Steel Pvt. Ltd.", "Marwah Steel Pvt. Ltd.", "Andheri East"],
["hotelbird", "Hotel Birds Group", "Fankaar Interiors", "Jewar Airport, Noida"],
["mayur", "Mayur Farm House", "Mayur", "Karjat"]];

// Clients in the client's order. s = logo width as a % of its tile, set so all logos look equal in size.
// tile = tile colour for logos supplied in white or on their own colour. No logo = the name is set in type.
export const CLIENTS = [
{name:"Lodha Developers Limited",tier:"best",logo:"lodha-developers-limited",w:640,h:101,s:76,tile:"#0d0d0d"},
{name:"The Wadhwa Group",tier:"best",logo:"the-wadhwa-group",w:290,h:46,s:76},
{name:"Notandas Realty",tier:"best",logo:"notandas-realty",w:500,h:205,s:53},
{name:"Viceroy Properties LLP",tier:"best",logo:"viceroy-properties-llp",w:613,h:138,s:72},
{name:"Reliance Industries Ltd.",tier:"best",logo:"reliance-industries-ltd",w:640,h:444,s:41},
{name:"Shapoorji Pallonji Group",tier:"better",logo:"shapoorji-pallonji-group",w:264,h:148,s:46},
{name:"Kolte Patil Developers",tier:"better",logo:"kolte-patil-developers",w:115,h:111,s:35},
{name:"MJ Shah Group",tier:"better",logo:"mj-shah-group",w:408,h:158,s:55},
{name:"M S Realty Developers",tier:"better",logo:"m-s-realty-developers",w:630,h:314,s:48},
{name:"Dynamix Group",tier:"better",logo:"dynamix-group",w:530,h:351,s:42},
{name:"Mehta Jaising Builders LLP",tier:"better",logo:"mehta-jaising-builders-llp",w:281,h:50,s:76},
{name:"Radius Developers LLP",tier:"better",logo:"radius-developers-llp",w:171,h:47,s:65},
{name:"Sunteck Realty Ltd.",tier:"better",logo:"sunteck-realty-ltd",w:386,h:111,s:64},
{name:"Patel Engineering Ltd.",tier:"better",logo:"patel-engineering-ltd",w:394,h:208,s:47},
{name:"Zeus Housing Company",tier:"better",logo:"zeus-housing-company",w:125,h:264,s:22},
{name:"Mayur Farms, Karjat",tier:"good"},
{name:"Marwah Steels Pvt. Ltd.",tier:"good",logo:"marwah-steels",w:357,h:219,s:46},
{name:"Sumer Group",tier:"good",logo:"sumer-group",w:483,h:256,s:60},
{name:"Prince Care Realty",tier:"good",logo:"prince-care-realty",w:259,h:74,s:64},
{name:"Larsen & Toubro Limited",tier:"good",logo:"larsen-and-toubro-limited",w:225,h:225,s:34},
{name:"RNA Builders Limited",tier:"good",logo:"rna-builders-limited",w:401,h:401,s:34},
{name:"Vakratunda Buildcon Pvt. Ltd.",tier:"good"},
{name:"Hubtown Limited",tier:"good",logo:"hubtown-limited",w:512,h:64,s:76},
{name:"Shah Constructions",tier:"good",logo:"shah-constructions",w:497,h:91,s:76},
{name:"Woodstock Group",tier:"good",logo:"woodstock-group",w:281,h:246,s:37,tile:"#293541"},
{name:"Karmvir Chiraj Realty LLP",tier:"good",logo:"karmvir-chiraj-realty",w:482,h:133,s:74},
{name:"Fankaar Interiors, Delhi",tier:"good"}];

// Client testimonials. While this list is empty the section and its menu entry stay hidden.
// Only add real quotes the client has permission to publish. logo is optional: a file in img/clients/, without .webp
// {quote: 'What they said.', name: 'Full name', role: 'Job title', company: 'Company', logo: 'viceroy-properties-llp'},
export const TESTIMONIALS = [];

// name, text, photo in img/service/, what the photo shows
export const SERVICES = [
['Tile Installation','Professional floor and wall tiling, set to one line so every joint runs true from the floor up the wall.','tile','Lift lobby lined with large banded slabs above a light floor'],
['Marble Installation','Precision marble flooring and wall cladding, with slabs book-matched so the veins carry on across every joint.','marble','Lobby with a beige veined marble floor and curved walls'],
['Granite and Stone Works','Expert installation of natural stone for the steps, thresholds, counters and entrances that take the most wear.','granite','Curved staircase with lit stone steps'],
['Stone Cladding','Interior and exterior walls faced in natural stone, fixed course by course and finished to last.','cladding','Stone-clad columns at 96 Tagore, Santacruz'],
['Flooring Solutions','Complete floors, from the pattern and borders to the final surface finish.','flooring','Lobby with a beige veined stone floor and a matching reception desk'],
['Specialised Fixing Works','Accurate cutting, fitting and finishing for curves, medallions, relief walls and one-of-a-kind layouts.','special','Dining table with a shaped stone top and a matching stone base']];

// Awards: title, who gave it and when, text, photo in img/awards/, what the photo shows
export const AWARDS = [
['Contractor of the Month','Viceroy Properties, August 2025','Presented to APCIVILWORKS for exceptional performance and dedication on site.','contractor','Amarsingh Kumavat receiving the trophy and certificate from Viceroy Properties'],
['Quality Champion of the Month','Viceroy Properties, August 2023','Awarded for Best Contractor in Finishing and for meeting the project\u2019s quality targets.','quality-champion','Quality Champion of the Month certificate from Viceroy Properties, August 2023'],
['Best Safety Award','MS Realty, K-2 Courtyard, Kalina','A Certificate of Appreciation for our site team\u2019s exemplary and proactive safety efforts.','safety','Certificate of Appreciation for safety efforts from MS Realty, K-2 Courtyard']];

// The team grid (About Us): six photos in img/team/ (-s is the small version)
export const TEAM_PHOTOS = [
['courtyard','The APCIVILWORKS crew in hard hats, lined up at Courtyard'],
['line','APCIVILWORKS crew members in hard hats and safety vests on site'],
['crew','The full crew across a paved courtyard at a building site'],
['courtyard-right','APCIVILWORKS crew members with arms folded at Courtyard'],
['crew-four','A closer view of crew members in hard hats and safety vests'],
['certificates','The site team holding their certificates']];

// Glimpse of Our Projects (Our Services). Files in img/sites/.
export const SITE_PHOTOS = [
['lobby-onyx','Reception with onyx-look wall slabs, a green wall and a dark marble desk'],
['hallway','Hallway with a polished marble floor between fluted glass panels'],
['kitchen','Long kitchen with a polished stone floor'],
['tagore-wall','96 Tagore boundary wall in black veined stone'],
['lobby-model','Lobby with sculpted columns around a building model, on a polished stone floor'],
['bathroom','Bathroom finished in stone, with a walk-in shower and freestanding bath'],
['foyer-bench','Foyer with a veined stone bench and a polished marble floor, opening onto the dining room'],
['bedroom','Bedroom with a herringbone wood floor and a wood-panelled wall'],
['entrance-hall','Double-height entrance hall with a beige stone floor'],
['living-dining','Living and dining room with a stone-topped dining table and a polished floor'],
['facade-6','Travertine house seen from the street corner'],
['tagore-reception','96 Tagore reception wall in grey veined stone, with a bronze display niche']];
