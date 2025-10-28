# 37-3 Setup Router, Router path, exact path not found path

## Route is used to go one page to another page.
## npm install react-router -> used to imstall react-router on project
## After installing we need to import {} some routing component from 'react-router'. ==> BrowserRouter, Routes, Route
## BrowserRouter is top parent Component of Router and the first child of BrowserRouter is Routes
## The child of Routes is Route component. Where we use path and Component/element props 
## Component ouside of Routes Component will displayed in all routes.

### ==> import {BrowserRouter, Routes, Route} from 'react-router';
### ==> function App(){
### ==>     return (
### ==>         <BrowserRouter>
### ==>             <Header></Header>
### ==>             <Routes>
### ==>                 <Route path="/shop" Component={Shop}></Route>
### ==>                 <Route path="/shop" Component={Review}></Route>
### ==>                 <Route path="/shop" Component={Inventory}></Route>
### ==>                 <Route exact path="/" Component={Shop}></Route>
### ==>                 <Route path="*" Component={NotFound}></Route>
### ==>             </Routes>
### ==>             <Routes></Routes>
### ==>         </BrowserRouter>
### ==>     )
### ==> 
### ==> }
### ==> 
### ==> 
### ==> 
### ==> 