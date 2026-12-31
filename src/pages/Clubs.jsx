import TitrePage from "../components/TitrePage";
import ClubBloc from "../components/ClubBloc";
import { clubs } from "../data/filiere";
function Clubs() {
 return (
 <>
 <TitrePage titre="Clubs" sousTitre="Une réunion par semaine, ouverte à tous" />
 <div className="container py-5">
 {clubs.map((c) => (
 <ClubBloc key={c.id} club={c} />
 ))}
 </div>
 </>
 );
}
export default Clubs;