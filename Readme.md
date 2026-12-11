npm init
nvm use
nvm install 22.10.0
.nvmrc
npx tsc --init

npx prettier . --write

npx eslint . --fix
npx eslint . --check

npm install --save-dev husky
npx husky init

npm i dotenv

npm i winston
npm i @types/winston

npm i express

npm i http-errors

npm i --save-dev jest
npm i --save-dev ts-jest

docker build -t auth-service:dev -f docker/dev/Dockerfile .

docker image ls
docker ps
docker stop <containerId>

<!-- docker run --rm -it -v $(pwd):/usr/src/app -v /usr/src/app/node_modules
  --env-file $(pwd)/.env -p 5501:5501 -e NODE_ENV=development auth-prep:dev -->

  <!-- --rm:used to delete the container which is stop so when we 
  -it to run interactive mode
  -v ${pwd}:/usr/src/app:to sync working directory with container directory
  -v /usr/src/app/node_modules:not sync node_modules
  for powershell use pwd 
  for cmd use  %cd% -->

<!--
  docker run --rm -it -v %cd%:/usr/src/app -v /usr/src/app/node_modules --env-file %cd%/.env -p 5501:5501 -e NODE_ENV=development auth-prep:dev
  5501:left side is local port
  5501:right side is container port
  -e NODE_ENV=development is the way to pass environment variable
  we can give customname for the container by name parameter -->

if container is running in interactive mode:ctrl+c
if container is running in detached mode:
docker ps
docker stop <containerId>

docker run --name some-postgres -e POSTGRES_USER=root -e POSTGRES_PASSWORD=root -v pgdata:/var/lib/postgresql/data -p 5432:5432 -d postgres
docker run --name some-postgres -e POSTGRES_USER=root -e POSTGRES_PASSWORD=root -v pgdata18:/var/lib/postgresql -p 5432:5432 -d postgres:18

docker exec it some-postgress psql -U postgres

some-postgress :container name we can give container Id
psql:password
postgres:user

what is typeORm
typeORM supports both activeRecord and DataMapper

npm install typeORM --save
npm install reflect-metadata --save
npm install pg --save
npx typeorm init --database postgres