import {
  siHcl,
  siInfosys,
  siPersistent,
  siTcs,
  siWipro,
  siZoho,
} from 'simple-icons';

export interface CompanyLogoItem {
  id: string;
  name: string;
  color: string;
  svgPath?: string;
  customIcon?:
    | 'cts'
    | 'htc'
    | 'apa'
    | 'freshworks'
    | 'hexaware'
    | 'mphasis'
    | 'cyient'
    | 'capgemini'
    | 'birlasoft';
}

export const TRAINER_COMPANIES: CompanyLogoItem[] = [
  { id: 'c-tcs', name: 'TCS', color: `#${siTcs.hex}`, svgPath: siTcs.path },
  { id: 'c-cts', name: 'CTS', color: '#1A4CA1', customIcon: 'cts' },
  { id: 'c-htc', name: 'HTC', color: '#0B4F9C', customIcon: 'htc' },
  { id: 'c-hcl', name: 'HCL', color: `#${siHcl.hex}`, svgPath: siHcl.path },
  { id: 'c-wipro', name: 'Wipro', color: `#${siWipro.hex}`, svgPath: siWipro.path },
  { id: 'c-infosys', name: 'Infosys', color: `#${siInfosys.hex}`, svgPath: siInfosys.path },
  { id: 'c-apa', name: 'APA Engineering', color: '#0F4C81', customIcon: 'apa' },
  { id: 'c-zoho', name: 'Zoho', color: `#${siZoho.hex}`, svgPath: siZoho.path },
  { id: 'c-freshworks', name: 'Freshworks', color: '#00A651', customIcon: 'freshworks' },
  { id: 'c-persistent', name: 'Persistent', color: `#${siPersistent.hex}`, svgPath: siPersistent.path },
  { id: 'c-hexaware', name: 'Hexaware', color: '#2563EB', customIcon: 'hexaware' },
  { id: 'c-mphasis', name: 'Mphasis', color: '#003A70', customIcon: 'mphasis' },
  { id: 'c-cyient', name: 'Cyient', color: '#0073CE', customIcon: 'cyient' },
  { id: 'c-capgemini', name: 'Capgemini', color: '#0070AD', customIcon: 'capgemini' },
  { id: 'c-birlasoft', name: 'Birlasoft', color: '#E31837', customIcon: 'birlasoft' },
];
