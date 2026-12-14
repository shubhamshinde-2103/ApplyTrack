function StatusBadge({status}){

    let styles =""
    if(status === "Applied"){
        styles= "bg-blue-100 text-blue-700"
    }
    else if(status === "Interview"){  
      styles = "bg-yellow-100 text-yellow-700"              
    }
    else if(status === "Selected"){
      styles = "bg-green-100 text-green-700"
    }
    else if(status === "Rejected"){
      styles = "bg-red-100 text-red-700"
    }
    else if(status === "Offer Received"){
      styles = "bg-purple-100 text-purple-700"
    }
    return(
        <span className={`${styles} px-3 py-1 rounded-full text-xs font-medium`}>{status}</span>
    )
}
export default StatusBadge