/**
 * HVAC service catalogue — the single source of truth for the services pages.
 *
 * Structure (three levels):
 *   serviceCategories[]  → broad service (e.g. Cooling Services)
 *     └─ children[]      → sub-service (e.g. Air Conditioning)
 *          └─ actions[]  → installation / replacement / repair / tune-up tabs
 *
 * Node fields:
 *   id, label, shortLabel, icon, tone, image, summary, description,
 *   leaf, children?, actions?, includes?, signs?
 *
 * `tone` drives the accent colour across the site:
 *   cooling  → iso-blue
 *   heating  → iso-orange
 *   systems  → navy / white
 *
 * `icon` refers to a Lucide icon name registered in components/ui/iconRegistry.js.
 * `image` maps to a photo in components/pages that render category artwork.
 *
 * Leaf categories (HVAC Maintenance, Air Duct Cleaning) have no children — their
 * category route renders the single service detail directly.
 */

const ACTION_LIBRARY = {
  installation: {
    id: 'installation',
    label: 'Installation',
    summary:
      'A planned installation with the right equipment for the space, clean workmanship, and a tested startup before we leave.',
    includes: [
      'Load and site assessment before equipment is specified',
      'Right-sized unit and matched components',
      'Clean line work, safe connections and code compliance',
      'Startup testing, airflow checks and a walkthrough of the controls',
    ],
  },
  replacement: {
    id: 'replacement',
    label: 'Replacement',
    summary:
      'Removing the old equipment and replacing it with a system matched to the space, the ductwork and the actual load.',
    includes: [
      'Condition and load review of the existing system',
      'Safe removal and responsible disposal of old equipment',
      'Matched replacement equipment and new connections',
      'Commissioning, testing and clear documentation',
    ],
  },
  repair: {
    id: 'repair',
    label: 'Repair',
    summary:
      'A diagnose-first repair visit that finds the cause, explains the options, and restores reliable operation.',
    includes: [
      'Full diagnostic of the system and its controls',
      'A clear explanation of the fault and the repair options',
      'Repair using appropriate parts and safe procedures',
      'Post-repair testing and a note on preventing a repeat',
    ],
  },
  'tune-up': {
    id: 'tune-up',
    label: 'Tune-up',
    summary:
      'A seasonal check that cleans, tests and adjusts the system so it runs efficiently through peak demand.',
    includes: [
      'Filter, coil and drain checks and cleaning',
      'Electrical, refrigerant and airflow measurements',
      'Adjustments for efficient, quiet operation',
      'Written findings and prioritized recommendations',
    ],
  },
};

function makeActions(keys, overrides = {}) {
  return keys.map((key) => ({
    ...ACTION_LIBRARY[key],
    ...(overrides[key] || {}),
  }));
}

function subService({
  id,
  label,
  shortLabel = label,
  icon,
  summary,
  description,
  actions = [],
  includes = [],
  signs = [],
}) {
  return {
    id,
    label,
    shortLabel,
    icon,
    summary,
    description,
    actions,
    includes,
    signs,
  };
}

function category({
  id,
  label,
  shortLabel = label,
  icon,
  tone,
  image = 'systems',
  summary,
  description,
  leaf = false,
  children,
  includes = [],
  signs = [],
}) {
  return {
    id,
    label,
    shortLabel,
    icon,
    tone,
    image,
    summary,
    description,
    leaf,
    children,
    includes,
    signs,
    href: `/services/${id}`,
  };
}

const HVAC_MAINTENANCE = category({
  id: 'hvac-maintenance',
  label: 'HVAC Maintenance',
  shortLabel: 'Maintenance',
  icon: 'Wrench',
  tone: 'systems',
  image: 'systems',
  leaf: true,
  summary:
    'Scheduled inspections and tune-ups that keep heating and cooling systems efficient, safe and ahead of small failures.',
  description:
    'Maintenance is the least glamorous part of HVAC and the one that protects everything else. We inspect the full system, clean what needs cleaning, measure what needs measuring, and leave you with a clear list of what is fine, what is wearing, and what should be planned before it becomes an emergency.',
  includes: [
    'Multi-point inspection of heating and cooling components',
    'Filter checks, coil cleaning and drain-line clearing',
    'Electrical, refrigerant and airflow measurements',
    'Written findings and prioritized recommendations',
  ],
  signs: [
    'The system is heading into a heating or cooling season without a recent check',
    'Energy bills are creeping up without a change in how the space is used',
    'The system short-cycles, sounds different or takes longer to reach temperature',
    'You want small wear items handled before they turn into a no-cool or no-heat call',
  ],
});

const COOLING_SERVICES = category({
  id: 'cooling-services',
  label: 'Cooling Services',
  shortLabel: 'Cooling',
  icon: 'Snowflake',
  tone: 'cooling',
  image: 'cooling',
  summary:
    'Air conditioning, air handlers and zoning — installed, replaced, repaired and tuned for dependable summer comfort.',
  description:
    'Cooling work is about more than a cold coil. We look at the load on the space, the condition of the equipment and the way air moves through the building. Whether it is a new install or a system that has stopped keeping up, the goal is the same: predictable comfort without constant service calls.',
  children: [
    subService({
      id: 'air-conditioning',
      label: 'Air Conditioning',
      shortLabel: 'Air Conditioning',
      icon: 'AirVent',
      summary:
        'Central air conditioning installation, replacement, repair and seasonal tune-ups.',
      description:
        'Air conditioning carries most of the summer load. We size, install and service central AC so it removes heat and humidity evenly, runs within spec, and does not leave rooms fighting each other for cold air.',
      actions: makeActions(['installation', 'replacement', 'repair', 'tune-up'], {
        installation: { label: 'New Installation' },
        replacement: { label: 'Air Conditioning Replacement' },
        repair: { label: 'AC Repair' },
        'tune-up': { label: 'AC Tune-up' },
      }),
      signs: [
        'The house feels warm or humid even when the thermostat is calling for cooling',
        'Some rooms cool well while others stay noticeably warmer',
        'The outdoor unit runs constantly, short-cycles or makes unusual noises',
        'You are planning a new installation or the current system is nearing the end of its life',
      ],
    }),
    subService({
      id: 'air-handler',
      label: 'Air Handler',
      shortLabel: 'Air Handler',
      icon: 'Fan',
      summary:
        'Indoor air handler installation, replacement and repair — the blower and coil side of the cooling system.',
      description:
        'The air handler is where the cooling cycle meets the ductwork. A clean coil, a correctly set blower and a clear drain line are what turn a running condenser into comfortable air at the registers. We service the whole indoor side, not just the box outside.',
      actions: makeActions(['installation', 'replacement', 'repair']),
      signs: [
        'Airflow is weak at the registers even when the system is running',
        'The air handler rattles, hums loudly or cycles on and off',
        'Water is pooling near the indoor unit or the drain pan overflows',
        'The coil is frozen or the system cannot keep up on humid days',
      ],
    }),
    subService({
      id: 'zoning-system-cooling',
      label: 'Zoning System',
      shortLabel: 'Cooling Zoning',
      icon: 'Layers',
      summary:
        'Cooling zoning that lets different areas of the home hold different temperatures instead of one compromise setting.',
      description:
        'A single thermostat assumes the whole house is one room. Zoning divides the space into controlled areas with dampers and separate setpoints, so a warm upstairs bedroom and a cool main floor can both be right at the same time.',
      actions: makeActions(['installation', 'repair']),
      signs: [
        'Upstairs or west-facing rooms are consistently warmer than the rest of the home',
        'Closing vents to balance temperature has stopped working',
        'The system runs longer than it should because one area never satisfies',
        'You are renovating or adding conditioned space and want independent control',
      ],
    }),
  ],
});

const HEATING_SERVICES = category({
  id: 'heating-services',
  label: 'Heating Services',
  shortLabel: 'Heating',
  icon: 'Flame',
  tone: 'heating',
  image: 'heating',
  summary:
    'Boilers, furnaces, heat pumps and heating zones — kept safe, efficient and ready for the cold.',
  description:
    'Heating is a safety system as much as a comfort system. We inspect the full path — fuel, ignition, venting, distribution and controls — before recommending a repair or replacement. The aim is warmth that arrives predictably and equipment that is safe to live with.',
  children: [
    subService({
      id: 'zoning-system-heating',
      label: 'Zoning System',
      shortLabel: 'Heating Zoning',
      icon: 'Layers',
      summary:
        'Heating zoning for rooms and floors that never agree on a comfortable temperature.',
      description:
        'Heating zoning gives separate areas their own setpoints and damper control. It is a practical fix for a cold addition, a finished basement or a second floor that stays cooler than the main level no matter what the thermostat says.',
      actions: makeActions(['installation', 'repair']),
      signs: [
        'One room or floor stays cold while the rest of the house is comfortable',
        'The thermostat is set for one area and another area pays the price',
        'Dampers or zone controls no longer respond when the setpoint changes',
        'You are adding conditioned space and want it controlled independently',
      ],
    }),
    subService({
      id: 'boiler-services',
      label: 'Boiler Services',
      shortLabel: 'Boilers',
      icon: 'Gauge',
      summary:
        'Boiler installation, replacement and repair for hydronic heating systems.',
      description:
        'Boilers deliver heat through water, so pressure, temperature and circulation matter as much as the burner. We work through the whole loop — boiler, controls, pumps, piping and radiators — to find why a zone is cold or why the system is cycling.',
      actions: makeActions(['installation', 'replacement', 'repair']),
      signs: [
        'Radiators or baseboards stay cold while the boiler is running',
        'Pressure is low, the boiler keeps locking out, or you hear banging and gurgling',
        'The boiler is aging and repairs are becoming more frequent',
        'You are replacing an older boiler and want a properly sized, efficient unit',
      ],
    }),
    subService({
      id: 'furnace-services',
      label: 'Furnace Services',
      shortLabel: 'Furnaces',
      icon: 'Flame',
      summary:
        'Furnace installation, replacement and repair with attention to safe venting and even heat.',
      description:
        'A furnace has to do three jobs at once: burn fuel safely, move heat into the ductwork and shut down cleanly. We check ignition, flame quality, venting, blower operation and controls so the system heats the space without putting the household at risk.',
      actions: makeActions(['installation', 'replacement', 'repair']),
      signs: [
        'No heat, weak heat or a furnace that starts and stops repeatedly',
        'The blower runs but the air never feels warm',
        'You notice soot, a strange smell or a change in flame colour',
        'The furnace is old, noisy or needing repairs more often than usual',
      ],
    }),
    subService({
      id: 'heat-pump-services',
      label: 'Heat Pump Services',
      shortLabel: 'Heat Pumps',
      icon: 'RefreshCw',
      summary:
        'Heat pump installation, replacement and repair for year-round heating and cooling from one system.',
      description:
        'Heat pumps move heat instead of creating it, which makes them efficient but also sensitive to charge, airflow and defrost controls. We service both the indoor and outdoor sides so the system can switch between heating and cooling without losing capacity.',
      actions: makeActions(['installation', 'replacement', 'repair']),
      signs: [
        'The system heats poorly or falls behind when outdoor temperatures drop',
        'The outdoor unit ices over and does not clear itself',
        'Heating and cooling modes do not switch reliably',
        'You are considering a heat pump and want the load and existing ductwork assessed first',
      ],
    }),
  ],
});

const INDOOR_AIR_QUALITY = category({
  id: 'indoor-air-quality',
  label: 'Indoor Air Quality',
  shortLabel: 'Air Quality',
  icon: 'Leaf',
  tone: 'systems',
  image: 'airflow',
  summary:
    'Filtration, humidity and ventilation improvements for cleaner, healthier indoor air.',
  description:
    'Indoor air quality is the part of comfort you cannot see on a thermostat. Dust, excess humidity, dry winter air and stale rooms all change how a home feels and how the HVAC system performs. We treat air quality as a system: filter what should be caught, control moisture, and bring in fresh air where it is needed.',
  children: [
    subService({
      id: 'air-purification',
      label: 'Air Purification',
      shortLabel: 'Air Purification',
      icon: 'Filter',
      summary:
        'Air purification installation, replacement and repair for cleaner air through the HVAC system.',
      description:
        'Air purification adds filtration or treatment to the air already moving through the system. The right option depends on the equipment, the ductwork and what you are trying to remove — dust, pollen, smoke or odours.',
      actions: makeActions(['installation', 'replacement', 'repair']),
      signs: [
        'Dust builds up quickly on surfaces and around registers',
        'Allergy or respiratory symptoms improve when you leave the house',
        'Cooking, smoke or pet odours linger long after the source is gone',
        'The existing filter is basic and the system can support better filtration',
      ],
    }),
    subService({
      id: 'dehumidifier',
      label: 'Dehumidifier',
      shortLabel: 'Dehumidifier',
      icon: 'Droplets',
      summary:
        'Whole-home dehumidifier installation, replacement and repair for sticky, over-humid air.',
      description:
        'An air conditioner removes some humidity as a by-product, but not always enough. A dedicated dehumidifier holds indoor moisture at a healthier level without overcooling the space, which protects comfort, building materials and air quality.',
      actions: makeActions(['installation', 'replacement', 'repair']),
      signs: [
        'The air feels clammy even when the temperature is comfortable',
        'Windows sweat, or musty smells appear in the basement or crawl space',
        'The air conditioner runs long cycles mainly to control humidity',
        'A dehumidifier is running but not keeping up or is leaking',
      ],
    }),
    subService({
      id: 'humidifier',
      label: 'Humidifier',
      shortLabel: 'Humidifier',
      icon: 'Waves',
      summary:
        'Whole-home humidifier installation, replacement and repair for dry winter air.',
      description:
        'Dry air makes a heated home feel colder, dries out woodwork and can irritate skin and breathing. A properly sized whole-home humidifier adds moisture at the right level without creating condensation or encouraging mould.',
      actions: makeActions(['installation', 'replacement', 'repair']),
      signs: [
        'Static shocks, cracking woodwork or gaps appear in the heating season',
        'The air feels dry and the thermostat has to be set higher to stay comfortable',
        'Family members wake up with dry throats or irritated sinuses',
        'The existing humidifier is leaking, clogged or no longer raising humidity',
      ],
    }),
    subService({
      id: 'ventilation',
      label: 'Ventilation',
      shortLabel: 'Ventilation',
      icon: 'Wind',
      summary:
        'Ventilation installation, replacement and repair for stale rooms and trapped pollutants.',
      description:
        'Homes today are tighter than they used to be, which saves energy but can trap moisture, odours and pollutants. Ventilation brings controlled fresh air in and stale air out, so the house breathes without losing more conditioned air than it needs to.',
      actions: makeActions(['installation', 'replacement', 'repair']),
      signs: [
        'Rooms feel stale or stuffy even when the HVAC system is running',
        'Cooking, bathroom or pet odours spread through the house',
        'Condensation collects on windows or cold surfaces',
        'An existing exhaust fan, ERV or HRV is noisy, weak or not running',
      ],
    }),
  ],
});

const PROGRAMMABLE_THERMOSTAT = category({
  id: 'programmable-thermostat',
  label: 'Programmable Thermostat',
  shortLabel: 'Thermostats',
  icon: 'Thermometer',
  tone: 'systems',
  image: 'systems',
  summary:
    'Programmable thermostat installation and repair for schedules that match how the space is actually used.',
  description:
    'A thermostat is the control layer for everything else. The right settings can trim run time without sacrificing comfort; the wrong ones can make a healthy system look broken. We install and service programmable controls so the schedule, sensors and equipment all agree.',
  children: [
    subService({
      id: 'thermostat-installation',
      label: 'Programmable Thermostat Installation',
      shortLabel: 'Installation',
      icon: 'Settings2',
      summary:
        'Compatibility checks, clean wiring and a programmed schedule set up around your routine.',
      description:
        'Installation is more than mounting a screen. We confirm the new thermostat is compatible with the equipment, wire it cleanly, program a schedule that fits the household and walk through the controls so you can adjust it without a manual.',
      includes: [
        'Thermostat and system compatibility check',
        'Clean wiring and secure mounting',
        'Schedule programmed around your routine',
        'Walkthrough of settings, modes and app controls',
      ],
      signs: [
        'The current thermostat is difficult to program or impossible to read',
        'You want a schedule that matches work, school or travel patterns',
        'A new HVAC system needs a compatible control',
        'You want remote access or more detailed runtime information',
      ],
    }),
    subService({
      id: 'thermostat-repair',
      label: 'Programmable Thermostat Repair',
      shortLabel: 'Repair',
      icon: 'Wrench',
      summary:
        'Diagnostics and repair when the thermostat stops reading, switching or holding a schedule.',
      description:
        'Thermostat faults often look like HVAC faults. We test the control, the wiring and the equipment it commands to separate a bad thermostat from a system problem, then repair or recommend replacement only when it is actually needed.',
      includes: [
        'Control and low-voltage wiring diagnostics',
        'Temperature sensor and calibration checks',
        'Schedule and mode testing',
        'Repair or replacement guidance with a clear next step',
      ],
      signs: [
        'The screen is blank, flickering or unresponsive',
        'The system runs when it should be off or stays off when it should run',
        'The displayed temperature does not match the room',
        'The schedule resets or the thermostat loses settings',
      ],
    }),
  ],
});

const AIR_DUCT_CLEANING = category({
  id: 'air-duct-cleaning',
  label: 'Air Duct Cleaning',
  shortLabel: 'Duct Cleaning',
  icon: 'Wind',
  tone: 'systems',
  image: 'airflow',
  leaf: true,
  summary:
    'Duct cleaning and airflow assessment to reduce buildup and improve distribution through the system.',
  description:
    'Ductwork is the delivery network for every dollar of heating and cooling you buy. When it is restricted or contaminated, the equipment works harder and the rooms still do not feel right. We clean accessible runs, assess airflow and tell you honestly whether cleaning is the answer or whether a different fix makes more sense.',
  includes: [
    'Negative-pressure cleaning of accessible supply and return runs',
    'Register and grille cleaning',
    'Before-and-after airflow assessment',
    'Optional filtration or sealing recommendations based on what we find',
  ],
  signs: [
    'Visible dust or debris collects around registers and returns',
    'A musty or stale smell appears when the system starts',
    'Airflow is uneven from room to room',
    'The home has had recent renovation, water damage or heavy dust exposure',
  ],
});

const COMMERCIAL_HVAC = category({
  id: 'commercial-hvac',
  label: 'Commercial HVAC',
  shortLabel: 'Commercial',
  icon: 'Building2',
  tone: 'systems',
  image: 'systems',
  summary:
    'Heating and cooling for commercial spaces — installation, replacement and repair planned around the building’s schedule.',
  description:
    'Commercial comfort has different constraints: occupancy hours, tenant expectations, rooftop access and the cost of downtime. We plan commercial work around the way the building operates, not the other way around, and keep the scope clear from assessment through commissioning.',
  children: [
    subService({
      id: 'commercial-hvac-installation',
      label: 'Commercial HVAC Installation',
      shortLabel: 'Installation',
      icon: 'Settings2',
      summary:
        'New commercial HVAC systems specified, installed and commissioned around occupancy and load.',
      description:
        'A commercial install has to account for the building’s real load, zoning, controls and access. We review the space and the schedule first, then install and commission the system in a sequence that keeps disruptions visible and limited.',
      includes: [
        'Site, load and occupancy review before equipment is specified',
        'Equipment and controls selected for the commercial duty',
        'Phased installation planned around operating hours',
        'Commissioning, balancing and a staff walkthrough',
      ],
      signs: [
        'You are opening, expanding or renovating a commercial space',
        'Existing equipment is undersized for the current occupancy or layout',
        'Comfort complaints are affecting staff, tenants or customers',
        'A new tenant fit-out needs heating and cooling scoped correctly',
      ],
    }),
    subService({
      id: 'commercial-hvac-replacement',
      label: 'Commercial HVAC Replacement',
      shortLabel: 'Replacement',
      icon: 'RefreshCw',
      summary:
        'Aging commercial equipment replaced with minimal downtime and a clear commissioning plan.',
      description:
        'Replacement is a chance to correct the sizing, controls and access problems that made the old system expensive to own. We plan removal, rigging and startup around the building’s operating hours so the space stays usable.',
      includes: [
        'Condition, load and code review of the existing system',
        'Removal and disposal planned around building access',
        'Matched replacement equipment and controls',
        'Commissioning, balancing and documented performance',
      ],
      signs: [
        'Repairs are becoming more frequent than the equipment is worth',
        'The system uses obsolete refrigerant or parts that are hard to source',
        'Tenant comfort complaints continue after repeated repairs',
        'Operating costs or downtime are rising year over year',
      ],
    }),
    subService({
      id: 'commercial-hvac-repair',
      label: 'Commercial HVAC Repair',
      shortLabel: 'Repair',
      icon: 'Wrench',
      summary:
        'Diagnosis and repair for commercial heating and cooling systems, with downtime treated as the priority.',
      description:
        'When a commercial system goes down, the priority is restoring the space without creating a second problem. We diagnose the equipment and controls, explain the options clearly, and repair with parts and procedures suited to commercial duty.',
      includes: [
        'Diagnostic of equipment, controls and distribution',
        'Clear scope and priority for the repair',
        'Repair using commercial-duty parts and safe procedures',
        'Post-repair testing and a plan for the next failure point',
      ],
      signs: [
        'Occupants report hot or cold areas during operating hours',
        'A rooftop unit, boiler or controls system has stopped responding',
        'The system short-cycles, trips breakers or locks out',
        'You need a repair scoped quickly to protect business operations',
      ],
    }),
  ],
});

export const serviceCategories = [
  HVAC_MAINTENANCE,
  COOLING_SERVICES,
  HEATING_SERVICES,
  INDOOR_AIR_QUALITY,
  PROGRAMMABLE_THERMOSTAT,
  AIR_DUCT_CLEANING,
  COMMERCIAL_HVAC,
];

export const TONE_LABELS = {
  cooling: 'Cooling',
  heating: 'Heating',
  systems: 'Systems',
};

/** Top-level categories — keeps the home wheel, footer and request form working. */
export const activeServices = serviceCategories;

/** Leaf categories + every sub-service, flattened. */
export const flatServices = serviceCategories.flatMap((parent) => {
  if (parent.leaf) {
    return [
      {
        ...parent,
        categoryId: parent.id,
        categoryLabel: parent.label,
        href: `/services/${parent.id}`,
      },
    ];
  }

  return (parent.children || []).map((child) => ({
    ...child,
    tone: parent.tone,
    image: parent.image,
    categoryId: parent.id,
    categoryLabel: parent.label,
    href: `/services/${parent.id}/${child.id}`,
  }));
});

export const totalServiceCount = flatServices.length;

/** Backward-compatible flat alias for the admin prototype, which still imports `services`. */
export const services = flatServices;

export function findCategory(categorySlug) {
  return serviceCategories.find((item) => item.id === categorySlug);
}

export function findSubService(categorySlug, serviceSlug) {
  const parent = findCategory(categorySlug);
  if (!parent || parent.leaf) return undefined;
  return (parent.children || []).find((item) => item.id === serviceSlug);
}

export function serviceHref(parent, child) {
  return child ? `/services/${parent.id}/${child.id}` : `/services/${parent.id}`;
}

export function categoryServiceCount(parent) {
  return parent.leaf ? 1 : (parent.children || []).length;
}

export default serviceCategories;
