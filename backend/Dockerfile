FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY LuksonTracker.Model/LuksonTracker.Model.csproj           LuksonTracker.Model/
COPY LuksonTracker.Infrastructure/LuksonTracker.Infrastructure.csproj LuksonTracker.Infrastructure/
COPY LuksonTracker.Services/LuksonTracker.Services.csproj     LuksonTracker.Services/
COPY LuksonTracker.WebApi/LuksonTracker.WebApi.csproj         LuksonTracker.WebApi/
RUN dotnet restore LuksonTracker.WebApi/LuksonTracker.WebApi.csproj

COPY . .
RUN dotnet publish LuksonTracker.WebApi/LuksonTracker.WebApi.csproj \
    -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .

EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080
ENTRYPOINT ["dotnet", "LuksonTracker.WebApi.dll"]
