import {
  AirVent,
  Building2,
  Droplets,
  Fan,
  Filter,
  Flame,
  Gauge,
  Layers,
  Leaf,
  RefreshCw,
  Settings2,
  Snowflake,
  Thermometer,
  ThermometerSun,
  Waves,
  Wind,
  Wrench,
} from 'lucide-react';

const registry = {
  Snowflake,
  AirVent,
  Flame,
  ThermometerSun,
  Thermometer,
  RefreshCw,
  Wrench,
  Settings2,
  Wind,
  Fan,
  Filter,
  Waves,
  Leaf,
  Layers,
  Gauge,
  Droplets,
  Building2,
};

export function getIcon(name) {
  return registry[name] || Layers;
}

export default registry;
