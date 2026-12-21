import ApplicationTable from "../components/ApplicationTable";
function Applications({ applications, setApplications, editingId, setEditingId,title="All Applications"}) {
   return (
    <div>
        <h1 className="text-2xl font-bold mb-6">{title}</h1>

        <ApplicationTable
            applications={applications}
            setApplications={setApplications}
            editingId={editingId}
            setEditingId={setEditingId}
        />
    </div>
);
}

export default Applications;