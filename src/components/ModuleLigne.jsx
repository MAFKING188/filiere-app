function ModuleLigne({ module }) {
 return (
 <tr>
 <td>
 <strong>{module.nom}</strong>
 <span className="d-block">{module.description}</span>
 </td>
 <td>{module.semestre}</td>
 <td>{module.heures} h</td>
 </tr>
 );
}
export default ModuleLigne;