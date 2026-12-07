import heatPumpImage from '../../assets/img/heat-pump.jpg';
import radiatorImage from '../../assets/img/heating-radiator.jpg';
import roofImage from '../../assets/img/equipment-roof.jpg';
import airflowImage from '../../assets/img/airflow-fans.jpg';

export const SERVICE_IMAGES = {
  cooling: heatPumpImage,
  heating: radiatorImage,
  systems: roofImage,
  airflow: airflowImage,
};

export const SERVICE_ALT = {
  cooling: 'Outdoor air conditioning condenser unit',
  heating: 'Radiator valve adjusted for heating comfort',
  systems: 'Rooftop HVAC equipment on a commercial building',
  airflow: 'Ventilation fans moving air through a system',
};

export function serviceImage(key) {
  return SERVICE_IMAGES[key] || roofImage;
}

export function serviceAlt(key) {
  return SERVICE_ALT[key] || 'HVAC equipment';
}
