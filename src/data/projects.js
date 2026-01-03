export const projects = [
  {
    id: 1,
    title: "Noah's Ark Model",
    description: "A faithful scale model of the ark built by Noah",
    difficulty: "Intermediate",
    estimatedTime: "40-50 hours",
    woodTypes: ["Acacia", "Cedar"],
    image: "📦",
    wisdomPoints: 150,
    scripture: {
      reference: "Genesis 6:14-16",
      text: "Make yourself an ark of gopher wood. Make rooms in the ark, and cover it inside and out with pitch. This is how you are to make it: the length of the ark 300 cubits, its breadth 50 cubits, and its height 30 cubits.",
      context: "God instructed Noah to build an ark to save his family and the animals from the flood. The dimensions were specified precisely."
    },
    materials: [
      { name: "Acacia planks (1\" x 6\" x 8')", quantity: 24, unit: "boards" },
      { name: "Cedar boards (2\" x 4\" x 10')", quantity: 18, unit: "boards" },
      { name: "Wood pitch/sealer", quantity: 2, unit: "gallons" },
      { name: "Wood glue", quantity: 1, unit: "gallon" }
    ],
    steps: [
      {
        step: 1,
        title: "Cut Base Frame",
        description: "Cut cedar boards to create the base frame (300:50:30 ratio scaled down).",
        safetyNotes: ["Wear safety glasses", "Use push sticks with table saw"],
        duration: "4 hours"
      },
      {
        step: 2,
        title: "Build Hull Structure",
        description: "Assemble the hull using mortise and tenon joints, following biblical joinery techniques.",
        safetyNotes: ["Ensure proper ventilation when using glue"],
        duration: "8 hours"
      },
      {
        step: 3,
        title: "Install Decking",
        description: "Install the three deck levels using acacia planks.",
        safetyNotes: ["Check for splinters", "Sand edges smooth"],
        duration: "10 hours"
      },
      {
        step: 4,
        title: "Apply Pitch Coating",
        description: "Apply pitch (modern equivalent: marine-grade sealant) inside and out as specified.",
        safetyNotes: ["Work in well-ventilated area", "Use respirator", "Wear gloves"],
        duration: "6 hours"
      },
      {
        step: 5,
        title: "Final Assembly",
        description: "Add roof structure and complete finishing touches.",
        safetyNotes: ["Final safety inspection"],
        duration: "12 hours"
      }
    ],
    ancientTechniques: [
      "Mortise and tenon joinery",
      "Pitch sealing (waterproofing)",
      "Proportional construction (cubit system)"
    ],
    modernAdaptations: [
      "Use marine-grade sealant instead of pitch",
      "Power tools for cutting (table saw, miter saw)",
      "Wood glue for stronger joints",
      "Sandpaper for smooth finishes"
    ]
  },
  {
    id: 2,
    title: "Solomon's Temple Table",
    description: "A ceremonial table inspired by temple furniture",
    difficulty: "Advanced",
    estimatedTime: "60-80 hours",
    woodTypes: ["Olive Wood", "Acacia", "Gold leaf accents"],
    image: "🪑",
    wisdomPoints: 200,
    scripture: {
      reference: "1 Kings 7:48",
      text: "So Solomon made all the vessels that were in the house of the Lord: the golden altar, the golden table for the bread of the Presence...",
      context: "Solomon's temple featured elaborate furniture crafted from the finest materials, including olive wood overlaid with gold."
    },
    materials: [
      { name: "Olive wood planks (2\" x 12\" x 8')", quantity: 4, unit: "boards" },
      { name: "Acacia wood (1\" x 4\" x 6')", quantity: 8, unit: "boards" },
      { name: "Wood glue", quantity: 1, unit: "quart" },
      { name: "Gold leaf (optional)", quantity: 1, unit: "sheet pack" },
      { name: "Clear finish", quantity: 1, unit: "quart" }
    ],
    steps: [
      {
        step: 1,
        title: "Design Table Top",
        description: "Cut and join olive wood planks to create the table top using edge-to-edge joinery.",
        safetyNotes: ["Use featherboards on table saw", "Check blade alignment"],
        duration: "8 hours"
      },
      {
        step: 2,
        title: "Craft Legs",
        description: "Turn or carve four tapered legs from acacia wood, following biblical proportions.",
        safetyNotes: ["Secure work properly on lathe", "Wear face shield"],
        duration: "16 hours"
      },
      {
        step: 3,
        title: "Mortise and Tenon Joinery",
        description: "Create traditional mortise and tenon joints to attach legs to table frame.",
        safetyNotes: ["Use sharp chisels", "Secure workpiece in vise"],
        duration: "12 hours"
      },
      {
        step: 4,
        title: "Decorative Carving",
        description: "Add decorative elements inspired by temple motifs (pomegranates, flowers).",
        safetyNotes: ["Use carving tools carefully", "Keep tools sharp"],
        duration: "20 hours"
      },
      {
        step: 5,
        title: "Finishing",
        description: "Apply finish and optional gold leaf accents to honor the biblical design.",
        safetyNotes: ["Work in dust-free environment", "Allow proper drying time"],
        duration: "8 hours"
      }
    ],
    ancientTechniques: [
      "Mortise and tenon joinery",
      "Hand carving",
      "Gold overlay (optional)",
      "Proportional design based on temple measurements"
    ],
    modernAdaptations: [
      "Power tools for rough shaping",
      "Modern wood glue for joints",
      "Sandpaper and power sanders",
      "Clear polyurethane or tung oil finish"
    ]
  },
  {
    id: 3,
    title: "Biblical Altar",
    description: "A small-scale altar for home worship",
    difficulty: "Beginner",
    estimatedTime: "20-30 hours",
    woodTypes: ["Acacia", "Cedar"],
    image: "🔥",
    wisdomPoints: 100,
    scripture: {
      reference: "Exodus 27:1-2",
      text: "You shall make the altar of acacia wood, five cubits long and five cubits broad. The altar shall be square, and its height shall be three cubits. And you shall make horns on its four corners...",
      context: "The altar was a central piece of worship, constructed from acacia wood and overlaid with bronze."
    },
    materials: [
      { name: "Acacia wood (2\" x 6\" x 8')", quantity: 6, unit: "boards" },
      { name: "Wood screws", quantity: 50, unit: "screws" },
      { name: "Wood glue", quantity: 1, unit: "quart" },
      { name: "Wood finish", quantity: 1, unit: "pint" }
    ],
    steps: [
      {
        step: 1,
        title: "Cut Base",
        description: "Cut acacia boards to create a square base (adjust scale as desired).",
        safetyNotes: ["Measure twice, cut once", "Use square for accuracy"],
        duration: "3 hours"
      },
      {
        step: 2,
        title: "Build Horns",
        description: "Create four corner horns using traditional joinery or modern fasteners.",
        safetyNotes: ["Sand horns smooth to prevent splinters"],
        duration: "6 hours"
      },
      {
        step: 3,
        title: "Assemble Structure",
        description: "Join all pieces using wood glue and screws for stability.",
        safetyNotes: ["Pre-drill screw holes", "Avoid over-tightening"],
        duration: "8 hours"
      },
      {
        step: 4,
        title: "Sanding and Finishing",
        description: "Sand all surfaces smooth and apply a protective finish.",
        safetyNotes: ["Wear dust mask", "Sand with grain"],
        duration: "6 hours"
      }
    ],
    ancientTechniques: [
      "Acacia wood construction",
      "Horned altar design",
      "Square proportions"
    ],
    modernAdaptations: [
      "Modern fasteners for strength",
      "Power sanding",
      "Protective wood finishes",
      "Adjustable scale for home use"
    ]
  },
  {
    id: 4,
    title: "Olive Wood Bowl",
    description: "A handcrafted bowl from olive wood, a biblical favorite",
    difficulty: "Beginner",
    estimatedTime: "8-12 hours",
    woodTypes: ["Olive Wood"],
    image: "🍯",
    wisdomPoints: 75,
    scripture: {
      reference: "1 Kings 6:23",
      text: "In the inner sanctuary he made two cherubim of olivewood, each ten cubits high.",
      context: "Olive wood was prized for its beauty and grain, used in the most sacred parts of the temple."
    },
    materials: [
      { name: "Olive wood blank (8\" x 8\" x 4\")", quantity: 1, unit: "blank" },
      { name: "Food-safe finish", quantity: 1, unit: "pint" }
    ],
    steps: [
      {
        step: 1,
        title: "Mount Blank",
        description: "Secure olive wood blank on lathe, ensuring it's centered and balanced.",
        safetyNotes: ["Check lathe speed", "Wear face shield", "Remove jewelry"],
        duration: "1 hour"
      },
      {
        step: 2,
        title: "Rough Shaping",
        description: "Turn the exterior shape of the bowl using bowl gouges.",
        safetyNotes: ["Use sharp tools", "Maintain proper tool rest height"],
        duration: "3 hours"
      },
      {
        step: 3,
        title: "Hollow Interior",
        description: "Hollow out the interior, leaving appropriate wall thickness.",
        safetyNotes: ["Work from center outward", "Check wall thickness frequently"],
        duration: "3 hours"
      },
      {
        step: 4,
        title: "Sanding",
        description: "Sand inside and out, progressing through grits to 400.",
        safetyNotes: ["Wear dust mask", "Sand while spinning"],
        duration: "2 hours"
      },
      {
        step: 5,
        title: "Finish",
        description: "Apply food-safe finish (mineral oil or beeswax).",
        safetyNotes: ["Allow proper drying time"],
        duration: "1 hour"
      }
    ],
    ancientTechniques: [
      "Hand turning (if lathe available)",
      "Olive wood selection",
      "Traditional bowl proportions"
    ],
    modernAdaptations: [
      "Electric lathe",
      "Modern turning tools",
      "Food-safe finishes",
      "Power sanding"
    ]
  }
];

export const getUserProgress = () => {
  const stored = localStorage.getItem('userProgress');
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    wisdomPoints: 0,
    completedProjects: [],
    unlockedSecrets: [],
    level: 1
  };
};

export const saveUserProgress = (progress) => {
  localStorage.setItem('userProgress', JSON.stringify(progress));
};

export const calculateMaterials = (materials, scale = 1) => {
  return materials.map(material => ({
    ...material,
    adjustedQuantity: Math.ceil(material.quantity * scale)
  }));
};
