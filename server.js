import express from "express";

const app = express();
const PORT = 3001;
app.use(express.json());
app.use(express.static("."));


const donors = [
    {
        id: 1,
        name: "Rashmi",
        bloodGroup: "O+",
        location: "Mangaluru",
        contact: "9784236555"
    },
    {
        id: 2,
        name: "Pradeep",
        bloodGroup: "A-",
        location: "Bengaluru",
        contact: "9873562810"
    },
    {
        id: 3,
        name: "Soumya",
        bloodGroup: "B+",
        location: "Udupi",
        contact: "7896248336"
    },
    {
        id: 4,
        name: "Sagar",
        bloodGroup: "O+",
        location: "Mysuru",
        contact: "8647952444"
    }
];
let nextDonorId = 5;
let nextRequestId = 2;

const compatibility = {
    "A+": ["A+", "A-", "O+", "O-"],
    "A-": ["A-", "O-"],
    "B+": ["B+", "B-", "O+", "O-"],
    "B-": ["B-", "O-"],
    "AB+": [
        "A+", "A-", "B+", "B-",
        "AB+", "AB-", "O+", "O-"
    ],
    "AB-": ["A-", "B-", "AB-", "O-"],
    "O+": ["O+", "O-"],
    "O-": ["O-"]
};

app.get("/donors", (req, res) => {

    const { bloodGroup, location, mode } = req.query;

    let filteredDonors = [...donors];

    if (bloodGroup) {

        if (
            mode === "compatible" &&
            compatibility[bloodGroup]
        ) {

            const allowedGroups =
                compatibility[bloodGroup];

            filteredDonors = filteredDonors.filter(
                donor =>
                    allowedGroups.includes(
                        donor.bloodGroup
                    )
            );

        } else {

            filteredDonors = filteredDonors.filter(
                donor =>
                    donor.bloodGroup === bloodGroup
            );

        }
    }

    if (location) {

        filteredDonors = filteredDonors.filter(
            donor =>
                donor.location
                    .toLowerCase()
                    .includes(location.toLowerCase())
        );
    }

    res.status(200).json({

        message: "Donor data retrieved successfully",
        filteredDonors

    });

});

app.post("/donors", (req, res) => {

    const { name, bloodGroup, location, contact } = req.body;
    if (!name || !bloodGroup || !location || !contact) {
        return res.status(400).json({

            message: "Please fill all the fields"
        });

    }

    const newDonor = {
        id: nextDonorId++,
        name,
        bloodGroup,
        location,
        contact
    };

    donors.push(newDonor);

    res.status(201).json({
        message: "Donor registered successfully!",newDonor
    });

});

app.put("/donors/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, bloodGroup, location, contact } = req.body;
    const donor = donors.find(
        donor => donor.id === id
    );
    if (!donor) {
        return res.status(404).json({
            message: "Donor not found"
        });
    }
    if (!name || !bloodGroup || !location || !contact) {
        return res.status(400).json({
            message: "Please provide all fields"
        });
    }

    donor.name = name;
    donor.bloodGroup = bloodGroup;
    donor.location = location;
    donor.contact = contact;

    res.status(200).json({
        message: "Donor updated successfully",donor
    });

});

app.delete("/donors/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = donors.findIndex(
        donor => donor.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Donor not found"
        });
    }
    const deletedDonor = donors.splice(index, 1);
    res.status(200).json({
        message: "Donor deleted successfully",deletedDonor
    });
});

const Requests = [
    {
        id: 1,
        bloodGroup: "O+",
        quantity: 2,
        hospital: "City Hospital",
        location: "Mangaluru",
        requiredDate: "2026-08-08T09:30",
        contact: "987666489",
        status: "Active"
    }
];

app.post("/emer-req", (req, res) => {
    const {
        bloodGroup,
        quantity,
        hospital,
        location,
        requiredDate,
        contact
    } = req.body;

    if (!bloodGroup ||
        !quantity ||
        !hospital ||
        !location ||
        !requiredDate ||
        !contact
    ) {
        return res.status(400).json({
            message: "Please fill all the fields"
        });
    }

    if (Number(quantity) < 1) {
        return res.status(400).json({
            message: "Quantity must be at least 1"
        });

    }
    const newReq = {
        id: nextRequestId++,
        bloodGroup,
        quantity: Number(quantity),
        hospital,
        location,
        requiredDate,
        contact,
        status: "Active"
    };

    Requests.push(newReq);

    res.status(201).json({
        message: "Emergency request submitted successfully!",newReq
    });

});

app.get("/emer-req", (req, res) => {
    res.status(200).json({
        message: "Emergency requests retrieved successfully",Requests
    });
});

app.put("/emer-req/:id", (req, res) => {

    const id = Number(req.params.id);
    const { status } = req.body;
    const request = Requests.find(
        request => request.id === id
    );
    if (!request) {
        return res.status(404).json({
            message: "Emergency request not found"
        });
    }
    if (status !== "Active" && status !== "Fulfilled") {
        return res.status(400).json({
           message: "Invalid status"
        });

    }
    request.status = status;

    res.status(200).json({
        message: "Request updated successfully",
        request
    });

});

app.get("/stats", (req, res) => {

    const activeRequests = Requests.filter(
        request => request.status === "Active"
    ).length;

    const fulfilledRequests = Requests.filter(
        request => request.status === "Fulfilled"
    ).length;

    const locations = new Set(
        donors.map(
            donor => donor.location.toLowerCase()
        )
    );

    res.json({

        totalDonors: donors.length,

        activeRequests: activeRequests,

        fulfilledRequests: fulfilledRequests,

        totalLocations: locations.size

    });

});
app.listen(PORT, () => {

    console.log(
        `Server is running at http://localhost:${PORT}`
    );

});