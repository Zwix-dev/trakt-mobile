export interface Track {
    id: Number;
    title: String;
    description:String; 
    type:String;
    address:String;
    acceptedLicenses:String;
    icon:String;
    schedules: String[];
    latitude?: number;
    longitude?: number;

}

