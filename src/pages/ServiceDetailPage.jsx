import { Navigate, useParams } from 'react-router-dom';
import { findCategory, findSubService } from '../data/services';
import ServiceDetailView from '../components/services/ServiceDetailView';

export default function ServiceDetailPage() {
  const { categorySlug, serviceSlug } = useParams();
  const parent = findCategory(categorySlug);

  if (!parent) {
    return <Navigate to="/services" replace />;
  }

  const service = findSubService(categorySlug, serviceSlug);

  if (!service) {
    return <Navigate to={parent.href} replace />;
  }

  return <ServiceDetailView parent={parent} service={service} />;
}
