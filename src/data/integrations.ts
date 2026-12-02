export type IntegrationGroupId = "erp" | "crm" | "search" | "payments" | "comms" | "cloud";

/** Platforms we have integrated or migrated in production - only names a buyer recognizes. Logos: Simple Icons (CC0) / Devicon (MIT) / official brand assets, in public/tech/. */
export const integrationGroups: { id: IntegrationGroupId; items: { name: string; logo?: string }[] }[] = [
  {
    id: "erp",
    items: [
      { name: "SAP ERP", logo: "/tech/sap.svg" },
      { name: "Infor ERP", logo: "/tech/infor.png" },
      { name: "nopCommerce", logo: "/tech/nopcommerce.svg" },
      { name: "Catsy PIM", logo: "/tech/catsy.svg" },
    ],
  },
  {
    id: "crm",
    items: [
      { name: "HubSpot CRM", logo: "/tech/hubspot.svg" },
      { name: "Salesforce", logo: "/tech/salesforce.svg" },
      { name: "Zendesk", logo: "/tech/zendesk.svg" },
    ],
  },
  {
    id: "search",
    items: [
      { name: "Algolia", logo: "/tech/algolia.svg" },
      { name: "Elasticsearch", logo: "/tech/elasticsearch.svg" },
      { name: "Builder.io", logo: "/tech/builderio.svg" },
    ],
  },
  {
    id: "comms",
    items: [
      { name: "Twilio", logo: "/tech/twilio.svg" },
    ],
  },
  {
    id: "payments",
    items: [
      { name: "Billtrust", logo: "/tech/billtrust.svg" },
      { name: "Duo 2FA", logo: "/tech/duo.svg" },
    ],
  },
  {
    id: "cloud",
    items: [
      { name: "AWS", logo: "/tech/aws.svg" },
      { name: "Microsoft Azure", logo: "/tech/azure.svg" },
    ],
  },
];

