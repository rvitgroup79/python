import HeroBrutal from '../components/brutal/HeroBrutal';
import TickerBrutal from '../components/brutal/TickerBrutal';
import CapabilitiesBrutal from '../components/brutal/CapabilitiesBrutal';
import ProofBrutal from '../components/brutal/ProofBrutal';
import IndustriesBrutal from '../components/brutal/IndustriesBrutal';
import WorkBrutal from '../components/brutal/WorkBrutal';
import SequenceBrutal from '../components/brutal/SequenceBrutal';
import ReviewsBrutal from '../components/brutal/ReviewsBrutal';
import FaqBrutal from '../components/brutal/FaqBrutal';
import ContactBrutal from '../components/brutal/ContactBrutal';

/**
 * Home runs on the brutalist design system (see the BRUTALIST LAYER block in
 * src/index.css). The `.brutal` wrapper scopes the paper/ink palette and the
 * display type so the remaining pages keep their existing styling until they
 * are migrated too.
 */
function Home() {
  return (
    <div id="home" className="brutal">
      <HeroBrutal />
      <TickerBrutal />
      <CapabilitiesBrutal />
      <ProofBrutal />
      <IndustriesBrutal />
      <WorkBrutal />
      <SequenceBrutal />
      <ReviewsBrutal />
      <FaqBrutal />
      <ContactBrutal />
    </div>
  );
}

export default Home;
