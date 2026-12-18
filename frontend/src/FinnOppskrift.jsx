import {oppskrifter} from './testdata.js'

function FinnOppskrift() {

    return (

    <div>
        <h2>Oppskrifter basert på garnet</h2>
        {oppskrifter.map((oppskrift) => (
            <div key={oppskrift.oppskriftId}>
                <h3>{oppskrift.tittel}</h3>
                <p>{oppskrift.beskrivelse}</p>
            </div>
        ))}
        
        
    </div>
    );
}
export default FinnOppskrift; 