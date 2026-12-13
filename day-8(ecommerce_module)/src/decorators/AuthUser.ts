function validate(target:AnalyserNode,propertyKey:string){
    let value : any;
    Object.defineProperty(target,propertyKey,{
        configurable:true,
        emmu
    })

}
export class user{
    @validate 
    username:string=""
}