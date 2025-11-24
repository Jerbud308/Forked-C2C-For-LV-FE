import { useParams } from 'react-router-dom';
import HarryEdelmanReport from './HarryEdelmanReport';
import DavidAltfederReport from './DavidAltfederReport';
import NotFound from '../../NotFound';

const DeliverableDetail = () => {
  const { deliverableId } = useParams();
  
  switch (deliverableId) {
    case 'harry-edelman-strategic-report':
      return <HarryEdelmanReport />;
    case 'david-altfeder-bidding-playbook':
      return <DavidAltfederReport />;
    default:
      return <NotFound />;
  }
};

export default DeliverableDetail;
