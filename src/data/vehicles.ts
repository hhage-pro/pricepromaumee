import heroEscape from "@/assets/hero-escape.jpg";
import heroExplorer from "@/assets/hero-explorer.jpg";
import heroMustang from "@/assets/hero-mustang.jpg";
import typeTruck from "@/assets/type-truck.jpg";
// Real vehicle photos live under src/assets/vehicles/.
// When the team adds more, import them here and swap the placeholder `image:` values below.
import hondaAccord from "@/assets/vehicles/honda-accord-sport.avif";
import toyotaRav4 from "@/assets/vehicles/toyota-rav4-trd.png";
import jeepGrandCherokee from "@/assets/vehicles/jeep-grand-cherokee.png";

/**
 * Imperfection documented by the Price Pro Maumee team during intake inspection.
 * `photo` is the close-up shot of the flaw — the team will replace the
 * placeholders below with real imperfection photos per vehicle.
 */
export type VehicleFlaw = {
  area: string;
  description: string;
  severity: "minor" | "moderate";
  /** Close-up photo of the imperfection. Placeholder in template. */
  photo?: string;
};

export type Vehicle = {
  id: string;
  name: string;
  year: string;
  image: string;
  gallery?: string[];
  marketPrice: number;
  ourPrice: number;
  leasePrice?: string;
  tag?: string;
  mileage?: string;
  vin: string;
  stock: string;
  bodyStyle: string;
  transmission: string;
  drivetrain: string;
  engine: string;
  exterior: string;
  interior: string;
  mpg: string;
  /** Optional pre-recorded walkthrough video URL. Live walkthroughs use the modal CTA. */
  walkthroughVideo?: string;
  condition: "Excellent" | "Very Good" | "Good";
  flaws: VehicleFlaw[];
  features: string[];
};

/**
 * Mixed-make used inventory reflecting the kind of lot Price Pro Maumee runs.
 * Images are placeholder re-uses from the /assets folder — swap with real
 * vehicle photos when the team stocks the template with real inventory.
 */
export const vehicles: Vehicle[] = [
  {
    id: "rav4-xle-2022",
    name: "2022 Toyota RAV4 TRD Off-Road",
    year: "2022",
    image: toyotaRav4,
    gallery: [toyotaRav4, toyotaRav4, toyotaRav4],
    marketPrice: 26990,
    ourPrice: 24990,
    tag: "Featured",
    mileage: "38,120",
    vin: "2T3P1RFV8NW123456",
    stock: "M22-0184",
    bodyStyle: "SUV",
    transmission: "8-Speed Automatic",
    drivetrain: "AWD",
    engine: "2.5L I-4 Dynamic Force",
    exterior: "Silver Sky Metallic",
    interior: "Black SofTex",
    mpg: "27 city / 34 hwy",
    condition: "Excellent",
    flaws: [
      {
        area: "Rear Bumper",
        description: "Light scratch (~1.5 in.) on driver-side corner. Paint intact, touch-up applied.",
        severity: "minor",
        photo: heroEscape,
      },
    ],
    features: ["Toyota Safety Sense 2.0", "Apple CarPlay + Android Auto", "Blind Spot Monitor", "Heated Front Seats", "Power Liftgate"],
  },
  {
    id: "accord-sport-2021",
    name: "2021 Honda Accord Sport 1.5T",
    year: "2021",
    image: hondaAccord,
    gallery: [hondaAccord, hondaAccord, hondaAccord],
    marketPrice: 23495,
    ourPrice: 21495,
    tag: "1 Owner",
    mileage: "32,450",
    vin: "1HGCV1F39MA098765",
    stock: "M21-0067",
    bodyStyle: "Sedan",
    transmission: "CVT",
    drivetrain: "FWD",
    engine: "1.5L Turbo I-4",
    exterior: "Crystal Black Pearl",
    interior: "Black Cloth Sport",
    mpg: "30 city / 38 hwy",
    condition: "Very Good",
    flaws: [
      {
        area: "Front Bumper",
        description: "Small rock chip (~1/2 in.) on lower lip. Touch-up paint included in sale.",
        severity: "minor",
        photo: heroMustang,
      },
      {
        area: "Driver Seat Bolster",
        description: "Mild wear on outer bolster from entry/exit. No tears or separation.",
        severity: "minor",
        photo: heroMustang,
      },
    ],
    features: ["Honda Sensing", "Apple CarPlay + Android Auto", "Moonroof", "Dual-Zone Climate", "LED Headlights"],
  },
  {
    id: "grandcherokee-limited-2022",
    name: "2022 Jeep Grand Cherokee 4xe",
    year: "2022",
    image: jeepGrandCherokee,
    gallery: [jeepGrandCherokee, jeepGrandCherokee, jeepGrandCherokee],
    marketPrice: 33750,
    ourPrice: 31990,
    tag: "Loaded",
    mileage: "29,480",
    vin: "1C4RJHBG9NC554433",
    stock: "M22-0251",
    bodyStyle: "SUV",
    transmission: "8-Speed Automatic",
    drivetrain: "4WD",
    engine: "3.6L Pentastar V6",
    exterior: "Diamond Black Crystal",
    interior: "Global Black Leather",
    mpg: "19 city / 26 hwy",
    condition: "Excellent",
    flaws: [],
    features: ["Quadra-Trac II 4WD", "10.1\" Uconnect 5", "Heated/Ventilated Seats", "Panoramic Sunroof", "360° Camera", "Adaptive Cruise"],
  },
  {
    id: "silverado-lt-2023",
    name: "2023 Chevrolet Silverado 1500 LT",
    year: "2023",
    image: typeTruck,
    gallery: [typeTruck, typeTruck, typeTruck],
    marketPrice: 39995,
    ourPrice: 37500,
    tag: "Low Miles",
    mileage: "18,220",
    vin: "3GCUDDED1PG877654",
    stock: "M23-0309",
    bodyStyle: "Truck · Crew Cab",
    transmission: "8-Speed Automatic",
    drivetrain: "4WD",
    engine: "5.3L EcoTec3 V8",
    exterior: "Summit White",
    interior: "Jet Black Cloth",
    mpg: "16 city / 20 hwy",
    condition: "Very Good",
    flaws: [
      {
        area: "Tailgate",
        description: "Small ding (~1 in.) on upper right from bed loading. Paint untouched.",
        severity: "minor",
        photo: typeTruck,
      },
      {
        area: "Bed Liner",
        description: "Light scratches consistent with normal truck use. Spray-in liner intact.",
        severity: "minor",
        photo: typeTruck,
      },
    ],
    features: ["Trailering Package", "Apple CarPlay + Android Auto", "Spray-In Bed Liner", "Trailer Brake Controller", "Rear-View Camera"],
  },
  {
    id: "f150-xlt-2021",
    name: "2021 Ford F-150 XLT SuperCrew",
    year: "2021",
    image: typeTruck,
    gallery: [typeTruck, typeTruck, typeTruck],
    marketPrice: 36990,
    ourPrice: 33995,
    tag: "Priced to Move",
    mileage: "44,830",
    vin: "1FTFW1E51MFB22211",
    stock: "M21-0133",
    bodyStyle: "Truck · SuperCrew",
    transmission: "10-Speed Automatic",
    drivetrain: "4WD",
    engine: "2.7L EcoBoost V6",
    exterior: "Oxford White",
    interior: "Medium Earth Gray Cloth",
    mpg: "19 city / 24 hwy",
    condition: "Good",
    flaws: [
      {
        area: "Driver Door",
        description: "Faint door ding (~1/2 in.) from a parking lot encounter. Paint intact.",
        severity: "minor",
        photo: typeTruck,
      },
      {
        area: "Rear Bumper",
        description: "Trailer hitch scuffing on underside. Not visible from standing height.",
        severity: "minor",
        photo: typeTruck,
      },
      {
        area: "Driver Seat",
        description: "Moderate bolster wear, consistent with mileage. No tears.",
        severity: "moderate",
        photo: typeTruck,
      },
    ],
    features: ["Tow Package", "SYNC 3", "Spray-In Bed Liner", "Power Folding Mirrors", "Trailer Brake Controller"],
  },
  {
    id: "outback-limited-2023",
    name: "2023 Subaru Outback Limited",
    year: "2023",
    image: heroExplorer,
    gallery: [heroExplorer, heroExplorer],
    marketPrice: 31750,
    ourPrice: 29995,
    tag: "Certified",
    mileage: "21,640",
    vin: "4S4BTGND7P3112233",
    stock: "M23-0088",
    bodyStyle: "Wagon · SUV",
    transmission: "CVT",
    drivetrain: "Symmetrical AWD",
    engine: "2.5L Boxer H-4",
    exterior: "Crystal White Pearl",
    interior: "Slate Black Leather",
    mpg: "26 city / 33 hwy",
    condition: "Excellent",
    flaws: [],
    features: ["EyeSight Driver Assist", "11.6\" Touchscreen", "Heated/Ventilated Seats", "Power Tailgate", "Roof Rails with Crossbars"],
  },
];

export function getVehicle(id: string) {
  return vehicles.find((v) => v.id === id);
}

export function formatPrice(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

export function flawCount(v: Vehicle) {
  return v.flaws.length;
}
