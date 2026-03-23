var app = angular.module("myApp", []);

// Controller
app.controller("myController", function($scope) {
    $scope.message = "Hello from Controller in external JS file!";
});

// Directive
app.directive("myDirective", function() {
    return {
        template: "<h3>This is a custom directive from external JS file.</h3>"
    };
});