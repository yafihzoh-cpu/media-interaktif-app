import cpuImg from '../assets/images/hardware_cpu_1798373489409.jpg';
import ramImg from '../assets/images/hardware_ram_1798373487074.jpg';
import ssdImg from '../assets/images/hardware_ssd_1798373490817.jpg';
import keyboardImg from '../assets/images/hardware_keyboard_1798373490032.jpg';
import mouseImg from '../assets/images/hardware_mouse_1798373492837.jpg';
import monitorImg from '../assets/images/hardware_monitor_1798373490701.jpg';

import kernelImg from '../assets/images/sw_kernel_os_1798375653037.jpg';
import biosImg from '../assets/images/sw_bios_uefi_1798375654984.jpg';
import driverImg from '../assets/images/sw_device_driver_1798375656030.jpg';
import fileSystemImg from '../assets/images/sw_file_system_1798375655114.jpg';
import antivirusImg from '../assets/images/sw_antivirus_1798375655223.jpg';
import optimizerImg from '../assets/images/sw_optimizer_1798375656063.jpg';
import ideImg from '../assets/images/sw_ide_code_1798375671754.jpg';
import compilerImg from '../assets/images/sw_compiler_1798375671206.jpg';
import interpreterImg from '../assets/images/sw_interpreter_1798375673395.jpg';
import debuggerGitImg from '../assets/images/sw_debugger_git_1798375670758.jpg';
import processMgrImg from '../assets/images/sw_process_mgr_1798375674480.jpg';
import memoryMgrImg from '../assets/images/sw_memory_mgr_1798375672230.jpg';
import guiDesktopImg from '../assets/images/sw_gui_desktop_1798375694521.jpg';
import apiMiddlewareImg from '../assets/images/sw_api_middleware_1798375691176.jpg';
import officeAppsImg from '../assets/images/sw_office_apps_1798375691176.jpg';
import designMediaImg from '../assets/images/sw_design_media_1798375693885.jpg';
import webBrowserImg from '../assets/images/sw_web_browser_1798375689462.jpg';
import cloudBackupImg from '../assets/images/sw_cloud_backup_1798375695261.jpg';

export const VISUAL_ASSETS = {
  cpu: cpuImg,
  ram: ramImg,
  ssd: ssdImg,
  keyboard: keyboardImg,
  mouse: mouseImg,
  monitor: monitorImg,
  kernel: kernelImg,
  firmware: biosImg,
  driver: driverImg,
  filesystem: fileSystemImg,
  antivirus: antivirusImg,
  optimizer: optimizerImg,
  ide: ideImg,
  compiler: compilerImg,
  interpreter: interpreterImg,
  debuggerGit: debuggerGitImg,
  processMgr: processMgrImg,
  memoryMgr: memoryMgrImg,
  guiDesktop: guiDesktopImg,
  apiMiddleware: apiMiddlewareImg,
  office: officeAppsImg,
  multimedia: designMediaImg,
  browser: webBrowserImg,
  backup: cloudBackupImg,
};

export const COMPONENT_IMAGE_MAP: Record<string, string> = {
  kernel: kernelImg,
  'process-mgr': processMgrImg,
  'memory-mgr': memoryMgrImg,
  filesystem: fileSystemImg,
  'ui-shell': guiDesktopImg,
  driver: driverImg,
  firmware: biosImg,
  api: apiMiddlewareImg,
  office: officeAppsImg,
  multimedia: designMediaImg,
  browser: webBrowserImg,
  antivirus: antivirusImg,
  backup: cloudBackupImg,
  optimizer: optimizerImg,
};
