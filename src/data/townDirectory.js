import { serviceAreasSorted } from './serviceAreas';

// Primary mailing ZIPs for the towns shown in the town finder. ZIPs are used
// for discovery; USPS assigns ZIPs by delivery route, so town limits can overlap.
const DIRECTORY = {
  'Abbottstown': ['17301', '17307'], 'Abell': ['20606'], 'Aberdeen': ['21001'],
  'Aberdeen Proving Ground': ['21005'], 'Abingdon': ['21009'], 'Accokeek': ['20607'],
  'Adamstown': ['21710'], 'Airville': ['17302'], 'Aldie': ['20105'], 'Alexandria': ['22301', '22302', '22304', '22305', '22306', '22307', '22308', '22309', '22310', '22311', '22312', '22314', '22315'],
  'Andrews Air Force Base': ['20762'], 'Annandale': ['22003'], 'Annapolis': ['21401', '21403', '21409'],
  'Annapolis Junction': ['20701'], 'Aquasco': ['20608'], 'Arlington': ['22201', '22202', '22203', '22204', '22205', '22206', '22207', '22209', '22213'],
  'Arnold': ['21012'], 'Ashburn': ['20147', '20148', '20149'], 'Ashton': ['20861'], 'Avenue': ['20609'],
  'Baldwin': ['21013'], 'Baltimore': ['21201', '21202', '21205', '21206', '21209', '21210', '21211', '21212', '21213', '21214', '21215', '21216', '21217', '21218', '21222', '21224', '21229', '21230', '21231'],
  'Barclay': ['21607'], 'Barnesville': ['20838'], 'Barstow': ['20610'], 'Bealsville': ['20611'],
  'Bear': ['19701', '19702'], 'Bel Air': ['21014', '21015'], 'Bel Alton': ['20611'], 'Belcamp': ['21017'],
  'Beltsville': ['20705'], 'Benedict': ['20612'], 'Benson': ['21018'], 'Bethesda': ['20814', '20815', '20816', '20817', '20892', '20894'],
  'Millersville': ['21108'], 'Severn': ['21144'], 'Glen Burnie': ['21060', '21061'], 'Severna Park': ['21146'],
  'Harmans': ['21077'], 'Crownsville': ['21032'], 'Pasadena': ['21122'], 'Odenton': ['21113'], 'Gambrills': ['21054'],
  'Hanover': ['21076'], 'Linthicum Heights': ['21090'], 'Curtis Bay': ['21226'], 'Crofton': ['21114'],
  'Fort George G Meade': ['20755'], 'Brooklyn': ['21225'], 'Elkridge': ['21075'], 'Jessup': ['20794'],
  'Halethorpe': ['21227'], 'Laurel': ['20707', '20708', '20723', '20724'], 'Savage': ['20763'], 'Bowie': ['20715', '20716', '20720', '20721'],
  'Columbia': ['21044', '21045', '21046'], 'Pikesville': ['21208'], 'Dundalk': ['21222', '21224'], 'Catonsville': ['21228'],
  'Ellicott City': ['21042', '21043'], 'Greenbelt': ['20770'], 'Burtonsville': ['20866'], 'Capitol Heights': ['20743'],
  'Lanham': ['20706'], 'Essex': ['21221'], 'Upper Marlboro': ['20772', '20774'], 'College Park': ['20740'],
  'Silver Spring': ['20901', '20902', '20903', '20904', '20906', '20910'], 'Towson': ['21204', '21286'],
  'Rockville': ['20850', '20852', '20853'], 'Kensington': ['20895'], 'Andrews Air Force Base': ['20762'],
  'Washington': ['20001', '20002', '20003', '20004', '20005', '20006', '20007', '20008', '20009', '20010', '20011', '20012', '20015', '20016', '20017', '20018', '20019', '20020', '20024', '20032'],
  'Washington Navy Yard': ['20374'], 'Fort Washington': ['20744'], 'Oxon Hill': ['20745'], 'Clinton': ['20735'],
  'Bethesda': ['20814', '20815', '20816', '20817'], 'Gaithersburg': ['20877', '20878', '20879', '20882'],
  'Germantown': ['20874', '20876'], 'Potomac': ['20854'], 'Chevy Chase': ['20815', '20825'], 'Rockville': ['20850', '20852', '20853'],
  'Fairfax': ['22030', '22031', '22032', '22033', '22035'], 'Falls Church': ['22041', '22042', '22043', '22044', '22046'],
  'Reston': ['20190', '20191', '20194'], 'Herndon': ['20170', '20171'], 'Ashburn': ['20147', '20148', '20149'],
  'Sterling': ['20164', '20165', '20166'], 'Leesburg': ['20175', '20176'], 'Woodbridge': ['22191', '22192', '22193'],
  'Manassas': ['20109', '20110', '20111'], 'Springfield': ['22150', '22151', '22152'], 'Burke': ['22015'],
  'Chantilly': ['20151', '20152'], 'Vienna': ['22180', '22181', '22182'], 'Great Falls': ['22066'], 'Dulles': ['20166'],
  'Mc Lean': ['22101', '22102'], 'West Mclean': ['22102'], 'Dunn Loring': ['22027'], 'Merrifield': ['22031'],
  'Oakton': ['22124'], 'Lorton': ['22079'], 'Fairfax Station': ['22039'], 'Manassas': ['20109', '20110', '20111'],
  'Dumfries': ['22025'], 'Gainesville': ['20155'], 'Haymarket': ['20169'], 'Nokesville': ['20181'], 'Aldie': ['20105'],
  'Alexandria': ['22301', '22302', '22304', '22305', '22306', '22307', '22308', '22309', '22310', '22311', '22312', '22314', '22315'],
};

const DC_TOWNS = new Set(['Washington', 'Washington Navy Yard']);
const VA_TOWNS = new Set([
  'Aldie', 'Alexandria', 'Annandale', 'Arlington', 'Ashburn', 'Burke', 'Chantilly', 'Dulles', 'Dumfries', 'Dunn Loring', 'Fairfax', 'Fairfax Station', 'Falls Church', 'Gainesville', 'Great Falls', 'Haymarket', 'Herndon', 'Leesburg', 'Lorton', 'Manassas', 'Mc Lean', 'Merrifield', 'Mount Vernon', 'Newington', 'Nokesville', 'Oakton', 'Occoquan', 'Reston', 'Springfield', 'Sterling', 'Triangle', 'Vienna', 'West Mclean', 'Woodbridge',
]);
const OTHER_TOWNS = new Set([
  'Abbottstown', 'Airville', 'Bear', 'Bethlehem', 'Brogue', 'Brownsville', 'Camden Wyoming', 'Cheswold', 'Clayton', 'Codorus', 'Conestoga', 'Dallastown', 'Delta', 'Dover', 'Drumore', 'Felton', 'Fairfield', 'Fawn Grove', 'Georgetown', 'Gettysburg', 'Glen Rock', 'Greensboro', 'Greenwood', 'Harrington', 'Hartly', 'Henderson', 'Holtwood', 'Houston', 'Kemblesville', 'Kenton', 'Kirkwood', 'Lewisville', 'Lincoln University', 'Littlestown', 'Loganville', 'Magnolia', 'Marydel', 'Massey', 'Mc Sherrystown', 'New Castle', 'New Freedom', 'New London', 'New Oxford', 'Newark', 'New Park', 'New Providence', 'Odessa', 'Peach Bottom', 'Pequea', 'Quarryville', 'Railroad', 'Red Lion', 'Refton', 'Shrewsbury', 'Seven Valleys', 'Smyrna', 'Spring Grove', 'Stewartstown', 'Thomasville', 'Townsend', 'Viola', 'Washington Boro', 'Windsor', 'Wrightsville', 'York', 'York New Salem', 'Bridgeville', 'Dahlgren', 'Clifton',
]);

export const townDirectory = serviceAreasSorted.map((name) => {
  const state = DC_TOWNS.has(name) ? 'DC' : VA_TOWNS.has(name) ? 'VA' : OTHER_TOWNS.has(name) ? 'Other' : 'MD';
  return { name, state, zips: DIRECTORY[name] ?? [] };
});

export const townStates = [
  { label: 'All states', value: 'all' },
  { label: 'Maryland', value: 'MD' },
  { label: 'Washington, DC', value: 'DC' },
  { label: 'Virginia', value: 'VA' },
];

