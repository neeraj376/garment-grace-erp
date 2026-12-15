export function groupInviteTemplate(name: string, customerName: string, groupLink: string) {
  return {
    name,
    languageCode: "en",
    ...(["originee_customer_community_v2", "originee_whatsappgroup_invite"].includes(name)
      ? {}
      : { bodyValues: [customerName || "Customer"], buttonValues: { "0": [groupLink] } }),
  };
}