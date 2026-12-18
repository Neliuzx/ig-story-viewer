export type StoryType = "video" | "image"


export type Story = {
    id:string, 
    type:StoryType, 
    url:string,
    timestamp:number | null

}

export type Success = {
    ok:true,
    username:string, 
    stories:Story[]
}

export type Failed = {
    ok:false,
    errMessage:string   
}

export type StoryStatus = Failed | Success