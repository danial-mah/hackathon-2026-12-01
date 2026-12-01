import DoctorSheet from "../../../components/DoctorSheet";

export const metadata = { title: "Scheda per il medico - Percorso Chiaro" };

export default async function SchedaPage({ params, searchParams }) {
  const { id } = await params;
  const sp = await searchParams;
  return <DoctorSheet nctId={id} regionId={sp?.regione || ""} />;
}
