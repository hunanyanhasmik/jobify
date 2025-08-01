import { redirect } from "react-router-dom";
import { toast } from "react-toastify";
import customFetch from "../utils/customFetch.js"


// register action

export const registerAction = async ({ request }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    try {
        await customFetch.post("/auth/register", data);
        toast.success("Registration successful");
        return redirect("/login");
    } catch (error) {
        toast.error(error?.response?.data?.msg);
        return error;
    }
};

// login action

export const loginAction = (queryClient) => async ({ request }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    try {
        await customFetch.post("/auth/login", data);
        queryClient.invalidateQueries();
        toast.success("Login successful")
        return redirect("/dashboard");
    } catch (error) {
        toast.error(error?.response?.data?.msg);
        return error
    }
}

// add job action

export const addJobAction = (queryClient) => async ({ request }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    try {
        await customFetch.post("/jobs", data);
        queryClient.invalidateQueries(["jobs"]);
        toast.success("Job added successfully");
        return redirect("all-jobs");
    } catch (error) {
        toast.error(error?.response?.data?.msg);
        return error;
    }
}

// update job action

export const editJobAction = (queryClient) => async ({ request, params }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    try {
        await customFetch.patch(`/jobs/${params.id}`, data);
        toast.success("Job edited successfully");
        queryClient.invalidateQueries(["jobs"]);
        return redirect("/dashboard/all-jobs");
    } catch (error) {
        toast.error(error?.response?.data?.msg);
        return error;
    }
}

// delete job action

export const deleteJobAction = (queryClient) => async ({ params }) => {
    try {
        await customFetch.delete(`/jobs/${params.id}`);
        toast.success("Job deleted successfully");
        queryClient.invalidateQueries(["jobs"]);
    } catch (error) {
        toast.error(error?.response?.data?.msg);
        return error;
    }

    return redirect("/dashboard/all-jobs");
};


// profile action

export const profileAction = (queryClient) => async ({ request }) => {
    const formData = await request.formData();
    const file = formData.get("avatar");

    if (file && file.size > 500000) {
        toast.error("Image size too large");
        return null;
    }

    try {
        await customFetch.patch("/users/update-user", formData);
        queryClient.invalidateQueries(["user"]);
        toast.success("Profile updated successfully");
        return redirect("/dashboard");
    } catch (error) {
        toast.error(error?.response?.data?.msg);
        return null;
    }

}