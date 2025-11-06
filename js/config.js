// Cấu hình SDK và ứng dụng
export const defaultConfig = {
  app_title: "Nhà khám phá hệ mặt trời",
  info_panel_title: "Thông tin hành tinh"
};

export let config = {};

export async function onConfigChange(newConfig) {
  config = newConfig;
  const title = config.app_title || defaultConfig.app_title;
  document.querySelector('#legend h3').textContent = title;
}

export const capabilities = {
  recolorables: [],
  borderables: [],
  fontEditable: undefined,
  fontSizeable: undefined
};

export function mapToEditPanelValues(config) {
  return new Map([
    ["app_title", config.app_title || defaultConfig.app_title],
    ["info_panel_title", config.info_panel_title || defaultConfig.info_panel_title]
  ]);
}

// Khởi tạo SDK nếu có
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities: () => capabilities,
    mapToEditPanelValues
  });
}

