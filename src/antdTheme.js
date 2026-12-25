//Colors, sizes and corners of the app, for every Ant Design part
export const antdTheme = {
  token: {
    // Dark enough to read: at least 4.5:1 on the grey page
    colorPrimary: "#157C5C",
    colorPrimaryBg: "#E8F7F1",
    colorLink: "#157C5C",
    colorInfo: "#1890FF",
    colorSuccess: "#2F7D11",
    colorWarning: "#A35F00",
    colorText: "rgba(0, 0, 0, 0.85)",
    colorTextHeading: "#6B6B6B",
    colorTextDescription: "rgba(0, 0, 0, 0.58)",
    colorBgLayout: "#F0F2F5",
    borderRadius: 2,
    borderRadiusLG: 2,
    borderRadiusSM: 2,
    lineHeight: 1.5715,
    lineHeightLG: 1.5715,
    lineHeightHeading1: 1.23,
    lineHeightHeading3: 1.35,
    // Boxes around the page arrows and a hollow radio button
    wireframe: true,
  },
  components: {
    Alert: { defaultPadding: "8px 15px" },
    Avatar: { colorTextPlaceholder: "#CCCCCC" },
    Card: { fontWeightStrong: 500 },
    DatePicker: { paddingXXS: 2 },
    Layout: {
      headerBg: "#001529",
      siderBg: "#001529",
      triggerBg: "#002140",
    },
    List: { colorSplit: "#F0F0F0", lineHeightLG: 1.5 },
    Menu: {
      darkItemBg: "#001529",
      darkSubMenuItemBg: "#000C17",
      itemBorderRadius: 0,
      subMenuItemBorderRadius: 0,
      itemMarginInline: 0,
      itemMarginBlock: 8,
    },
    Progress: { remainingColor: "#F5F5F5" },
    Table: { headerColor: "#157C5C" },
    Upload: { colorFillAlter: "#FAFAFA" },
  },
};
