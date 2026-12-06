import commonAPI from "./commonAPI";
import serverURL from "./serverURL";

// registerAPI
export const registerAPI=async(userDetails)=>
{
    return await commonAPI("POST",`${serverURL}/register`,userDetails)
}
export const loginAPI=async(loginDetails)=>
{
    return await commonAPI("POST",`${serverURL}/login`,loginDetails)
}
export const addBookAPI=async(reqBody,reqHeaders)=>
{
    return await commonAPI("POST",`${serverURL}/addbook`,reqBody,reqHeaders)
}
export const getAllBookAPI=async()=>
{
    return await commonAPI("GET",`${serverURL}/allbooks`,"")
}
export const getsingleViewBook=async(id)=>
{
    return await commonAPI("GET",`${serverURL}/singlebookview/${id}`,"")
}
export const getLatestViewBookAPI=async()=>
{
    return await commonAPI("GET",`${serverURL}/latestbook`,"")
}
export const updateUserDetailsAPI=async(id,userDetails,reqHeaders)=>
{
    return await commonAPI("PUT",`${serverURL}/updateuser/${id}`,userDetails,reqHeaders)
}
export const viewsellerAddBokksAPI=async(reqHeaders)=>
{
    return await commonAPI('GET',`${serverURL}/selleraddedbooks`,"",reqHeaders)
}
export const deleteBookByUserAPI =async(id,reqHeaders)=>
{
    return await commonAPI('DELETE',`${serverURL}/deletebookUser/${id}`,"",reqHeaders)
}
export const makePaymentAPI=async(id,reqHeaders)=>
{
    return await commonAPI('POST',`${serverURL}/makepayment/${id}`,"",reqHeaders)
}
export const purchasedUserAPI=async(reqHeaders)=>
{
return await commonAPI('GET',`${serverURL}/purchaseduser`,"",reqHeaders)
}
export const contactDetailsAPI =async(reqBody)=>
{
    return await commonAPI('POST',`${serverURL}/contactsdetails`,reqBody)
}
export const googleLoginAPI=async(reqBody)=>
{
    return await commonAPI('POST',`${serverURL}/google-login`,reqBody)
}
export const adminGetBookDetailsAPI=async(reqHeaders)=>
{
    return await commonAPI('GET',`${serverURL}/admin/allbook-Details`,"",reqHeaders)
}
export const adminGetUserDetailsAPI=async(reqHeaders)=>
{
    return await commonAPI('GET',`${serverURL}/admin/alluser-Details`,"",reqHeaders)
}
export const adminApproveBookAPI=async(id,reqHeaders)=>
{
    return await commonAPI('PUT',`${serverURL}/admin/${id}/update-approve`,"",reqHeaders)
}
export const adminGetFeedbackDetailsAPI=async(reqHeaders)=>
{
    return await commonAPI('GET',`${serverURL}/admin/contentsdisplay`,"",reqHeaders)
}
export const adminDasboardCountAPI=async(reqHeaders)=>
{
    return await commonAPI('GET',`${serverURL}/adminDashboard-countvalue`,"",reqHeaders)
}
export const adminDashboardChartAPI = async (reqHeaders) =>
{
    return await commonAPI(
        'GET',
        `${serverURL}/adminDashboard-chartdata`,
        "",
        reqHeaders
    )
}
export const viewAdminProfileAPI = async (reqHeaders) => {
    return await commonAPI(
        "GET",
        `${serverURL}/admin-profilefetched-details`,
        "",
        reqHeaders
    )
}
export const updateAdminProfileAPI=async(id,reqBody,reqHeaders)=>
{
    return await commonAPI('PUT',`${serverURL}/admin/update-profile/${id}`,reqBody,reqHeaders)
}