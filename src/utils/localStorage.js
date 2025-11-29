const KEY = 'multistep_signup_draft_v1'
export function saveDraft(data){
  try{
    localStorage.setItem(KEY, JSON.stringify(data))
  }catch(e){}
}
export function loadDraft(){
  try{
    const v = localStorage.getItem(KEY)
    return v ? JSON.parse(v) : null
  }catch(e){ return null }
}
export function clearDraft(){
  try{ localStorage.removeItem(KEY) }catch(e){}
}
